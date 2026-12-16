(function () {
  var previewFrame = document.getElementById('previewFrame');
  var websitePreview = document.getElementById('websitePreview');
  var softwarePreview = document.getElementById('softwarePreview');
  var deviceSwitch = document.getElementById('deviceSwitch');
  var previewCaption = document.getElementById('previewCaption');

  if (previewFrame && websitePreview && softwarePreview && deviceSwitch) {
    var previewButtons = document.querySelectorAll('[data-preview]');
    var deviceButtons = deviceSwitch.querySelectorAll('[data-device]');

    previewButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var service = button.getAttribute('data-preview');
        var isWebsite = service === 'website';

        previewFrame.setAttribute('data-service', service);
        websitePreview.hidden = !isWebsite;
        softwarePreview.hidden = isWebsite;
        deviceSwitch.hidden = !isWebsite;
        previewButtons.forEach(function (choice) {
          var selected = choice === button;
          choice.classList.toggle('is-active', selected);
          choice.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });

        if (previewCaption) {
          previewCaption.textContent = isWebsite
            ? 'Illustrative website layout — not a completed Bathokwa project.'
            : 'Illustrative software workflow — not a live Bathokwa product.';
        }
      });
    });

    deviceButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var device = button.getAttribute('data-device');
        previewFrame.setAttribute('data-device', device);
        deviceButtons.forEach(function (choice) {
          var selected = choice === button;
          choice.classList.toggle('is-active', selected);
          choice.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
      });
    });
  }

  var steps = Array.from(document.querySelectorAll('.path-step'));
  var pathPanel = document.getElementById('step-panel');
  var pathCount = document.getElementById('path-count');
  var pathTitle = document.getElementById('path-title');
  var pathCopy = document.getElementById('path-copy');
  var pathNodes = document.querySelectorAll('.path-node');
  var stepDetails = [
    {
      title: 'Start with the problem or goal.',
      copy: 'Tell us what you want to achieve, who it is for and what you already know. A rough idea is enough to begin a conversation.'
    },
    {
      title: 'Describe the people and steps involved.',
      copy: 'We can discuss who will use the website or software, what they need to do, and any important requirements or constraints.'
    },
    {
      title: 'Review requirements before committing.',
      copy: 'Project fit, feasibility and scope are reviewed with you. No delivery, feature set, price or schedule is assumed by sending an enquiry.'
    }
  ];

  function selectStep(index, moveFocus) {
    var selectedStep = steps[index];
    if (!selectedStep) return;

    steps.forEach(function (step, stepIndex) {
      var selected = stepIndex === index;
      step.classList.toggle('is-active', selected);
      step.setAttribute('aria-selected', selected ? 'true' : 'false');
      step.setAttribute('tabindex', selected ? '0' : '-1');
    });

    var details = stepDetails[index];
    if (pathCount) pathCount.textContent = 'STEP 0' + (index + 1) + ' / 03';
    if (pathTitle) pathTitle.textContent = details.title;
    if (pathCopy) pathCopy.textContent = details.copy;
    if (pathPanel) pathPanel.setAttribute('aria-labelledby', selectedStep.id);

    pathNodes.forEach(function (node, nodeIndex) {
      node.classList.toggle('is-current', nodeIndex <= index);
    });

    if (moveFocus) selectedStep.focus();
  }

  steps.forEach(function (step, index) {
    step.addEventListener('click', function () {
      selectStep(index, false);
    });

    step.addEventListener('keydown', function (event) {
      var nextIndex = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (index + 1) % steps.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (index - 1 + steps.length) % steps.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = steps.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      selectStep(nextIndex, true);
    });
  });

  var briefForm = document.getElementById('briefBuilder');
  var briefService = document.getElementById('briefService');
  var briefGoal = document.getElementById('briefGoal');
  var briefAudience = document.getElementById('briefAudience');
  var briefNeeds = document.getElementById('briefNeeds');
  var briefResult = document.getElementById('briefResult');
  var briefSummary = document.getElementById('briefSummary');
  var briefEmailLink = document.getElementById('briefEmailLink');
  var briefProgress = document.getElementById('briefProgress');

  function updateBriefProgress() {
    if (!briefProgress || !briefService) return;

    var completed = 1;
    [briefGoal, briefAudience, briefNeeds].forEach(function (field) {
      if (field && field.value.trim()) completed += 1;
    });
    briefProgress.textContent = '0' + completed + ' / 04';
  }

  function invalidateBriefResult() {
    updateBriefProgress();
    if (briefResult) briefResult.hidden = true;
  }

  if (briefForm && briefService && briefGoal && briefAudience && briefNeeds && briefResult && briefSummary && briefEmailLink) {
    [briefService, briefGoal, briefAudience, briefNeeds].forEach(function (field) {
      field.addEventListener('input', invalidateBriefResult);
      field.addEventListener('change', invalidateBriefResult);
    });
    updateBriefProgress();

    document.querySelectorAll('[data-choose-service]').forEach(function (button) {
      button.addEventListener('click', function () {
        var requestedService = button.getAttribute('data-choose-service');
        if (requestedService === 'website') {
          requestedService = 'Website development';
        } else if (requestedService === 'software') {
          requestedService = 'Software development';
        }

        var matchingOption = Array.from(briefService.options).find(function (option) {
          return option.value === requestedService;
        });
        if (!matchingOption) return;

        briefService.value = requestedService;
        briefService.dispatchEvent(new Event('change', { bubbles: true }));
        document.getElementById('project-brief').scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
        briefGoal.focus({ preventScroll: true });
      });
    });

    briefForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!briefForm.reportValidity()) return;

      var service = briefService.value;
      var goal = briefGoal.value.trim();
      var audience = briefAudience.value.trim();
      var needs = briefNeeds.value.trim();
      var isPotentialService = service.indexOf('potential: ') === 0;
      var serviceName = isPotentialService ? service.slice('potential: '.length) : service;
      var bodyLines = [
        'Hello Bathokwa Holdings,',
        '',
        isPotentialService
          ? 'I am interested in discussing this possible future service: ' + serviceName + '.'
          : 'I would like to discuss a ' + serviceName.toLowerCase() + ' project.',
        '',
        'Goal: ' + goal,
        'Intended users or audience: ' + (audience || 'Not specified yet'),
        'Pages, tasks or functions to discuss: ' + (needs || 'Not specified yet'),
        '',
        isPotentialService
          ? 'I understand this is a future service idea and is not currently offered. This email is not a booking or commitment.'
          : 'I understand that requirements, project fit and scope need to be reviewed before any delivery commitment.',
        '',
        'Regards'
      ];
      var subject = isPotentialService
        ? 'Interest in potential future service: ' + serviceName
        : serviceName + ' project enquiry';
      var composeUrl = 'https://mail.google.com/mail/?view=cm&fs=1'
        + '&to=Phomellomokonyane9%40gmail.com'
        + '&su=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(bodyLines.join('\n'));

      briefSummary.textContent = isPotentialService
        ? 'Future service idea: ' + serviceName + ' — ' + goal
        : serviceName + ' — ' + goal;
      briefEmailLink.href = composeUrl;
      briefResult.hidden = false;
      briefResult.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'nearest'
      });
      briefEmailLink.focus({ preventScroll: true });
    });
  }
}());
