(function () {
  var TO = 'hiring.tech@helpany.com';
  var ROLE = 'Senior Software Engineer (Full-Stack, IoT)';

  var COUNTRIES = ['Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia', 'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Côte d’Ivoire', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Democratic Republic of the Congo', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kosovo', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Macao', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'São Tomé and Príncipe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'];

  // US Visa Waiver Program countries; Romania joined in 2025
  var VWP_COUNTRIES = ['Andorra', 'Australia', 'Austria', 'Belgium', 'Brunei', 'Chile', 'Croatia', 'Czech Republic', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland', 'Israel', 'Italy', 'Japan', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta', 'Monaco', 'Netherlands', 'New Zealand', 'Norway', 'Poland', 'Portugal', 'Qatar', 'Romania', 'San Marino', 'Singapore', 'Slovakia', 'Slovenia', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Taiwan', 'United Kingdom'];

  var PERMIT_NEEDED = ['No, I need to apply for a work permit.', 'No, I have a student permit that needs approval to work full time.'];

  function isVwp(countries) {
    return countries.some(function (c) { return VWP_COUNTRIES.indexOf(c) !== -1; });
  }

  function needsPermit(answer) {
    return PERMIT_NEEDED.indexOf(answer) !== -1;
  }

  // A lone surrogate from pasted text makes encodeURIComponent throw
  function wellFormed(str) {
    return String(str).replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '\uFFFD');
  }

  function compose(d) {
    var subject = 'Application: ' + ROLE + ', ' + d.name + ' [habichta.com]';
    var body = [
      'Name: ' + d.name,
      'Email: ' + d.email,
      'LinkedIn or GitHub: ' + (d.profile || '-'),
      'Citizenship: ' + d.citizenship.join(', '),
      'Visa Waiver Program: ' + (isVwp(d.citizenship) ? 'yes' : 'no'),
      'Lives in Switzerland: ' + d.residence,
      'Work authorization: ' + d.authorization,
      'Needs Swiss work permit: ' + (needsPermit(d.authorization) ? 'yes' : 'no'),
      '',
      'A system or app I am proud of:',
      d.note,
      '',
      'CV: attached',
      '',
      'Sent via the application form at habichta.com/jobs'
    ].join('\n').replace(/\r?\n/g, '\r\n');
    return { subject: wellFormed(subject), body: wellFormed(body) };
  }

  function buildMailto(d) {
    var m = compose(d);
    return 'mailto:' + TO + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body);
  }

  function buildText(d) {
    var m = compose(d);
    return 'To: ' + TO + '\nSubject: ' + m.subject + '\n\n' + m.body.replace(/\r\n/g, '\n');
  }

  var api = window.HelpanyApply = {
    COUNTRIES: COUNTRIES,
    VWP_COUNTRIES: VWP_COUNTRIES,
    isVwp: isVwp,
    needsPermit: needsPermit,
    buildMailto: buildMailto,
    buildText: buildText,
    navigate: function (url) { location.href = url; }
  };

  var form = document.getElementById('apply-form');
  if (!form) return;

  var list = document.getElementById('countries');
  COUNTRIES.forEach(function (c) {
    var o = document.createElement('option');
    o.value = c;
    list.appendChild(o);
  });

  var $ = function (id) { return document.getElementById(id); };
  var radioValue = function (name) {
    var r = form.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : '';
  };
  var citizenships = function () {
    return [$('apply-citizenship').value.trim()]
      .filter(function (c) { return COUNTRIES.indexOf(c) !== -1; });
  };

  function updateVwp() {
    var note = form.querySelector('.vwp-note');
    var cs = citizenships();
    note.hidden = cs.length === 0;
    note.textContent = isVwp(cs)
      ? 'Visa Waiver Program: you can travel to the US with an ESTA.'
      : 'You would need a US visa for the yearly trip. That is fine, we can discuss it.';
  }

  function updatePermit() {
    form.querySelector('.permit-warning').hidden = !needsPermit(radioValue('authorization'));
  }

  function setInvalid(el, bad) {
    var targets = el.tagName === 'FIELDSET' ? el.querySelectorAll('input') : [el];
    Array.prototype.forEach.call(targets, function (t) { t.setAttribute('aria-invalid', bad ? 'true' : 'false'); });
    var err = $(el.id + '-error');
    if (err) err.hidden = !bad;
  }

  function trackEvent(name) {
    try {
      if (window.umami && typeof window.umami.track === 'function') window.umami.track(name);
    } catch (e) { /* analytics must never break the application flow */ }
  }

  $('apply-citizenship').addEventListener('input', updateVwp);
  $('apply-citizenship').addEventListener('change', updateVwp);
  form.querySelectorAll('input[name="authorization"]').forEach(function (r) {
    r.addEventListener('change', updatePermit);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var checks = [
      [$('apply-name'), $('apply-name').value.trim() !== ''],
      [$('apply-email'), $('apply-email').value.trim() !== '' && $('apply-email').checkValidity()],
      [$('apply-note'), $('apply-note').value.trim() !== ''],
      [$('apply-citizenship'), COUNTRIES.indexOf($('apply-citizenship').value.trim()) !== -1],
      [$('apply-residence'), radioValue('residence') !== ''],
      [$('apply-authorization'), radioValue('authorization') !== '']
    ];
    var firstBad = null;
    checks.forEach(function (c) {
      setInvalid(c[0], !c[1]);
      if (!c[1] && !firstBad) firstBad = c[0];
    });
    if (firstBad) {
      (firstBad.tagName === 'FIELDSET' ? firstBad.querySelector('input') : firstBad).focus();
      return;
    }
    var data = {
      name: $('apply-name').value.trim(),
      email: $('apply-email').value.trim(),
      profile: $('apply-profile').value.trim(),
      note: $('apply-note').value.trim(),
      citizenship: citizenships(),
      residence: radioValue('residence'),
      authorization: radioValue('authorization')
    };
    form.querySelector('.after-send textarea').value = buildText(data);
    form.querySelector('.after-send').hidden = false;
    trackEvent('application-submit');
    api.navigate(buildMailto(data));
  });
})();
