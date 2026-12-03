
    

    let cart = {};
    const formatVND = (num) => num.toLocaleString('vi-VN') + 'đ';

    const bbSvgMini = `
      <svg class="w-7 h-7 opacity-80 shrink-0" viewBox="0 0 100 100" fill="none">
        <path d="M35 19 L43 23 L22 57 C17 65, 22 76, 32 76 C41 76, 46 67, 42 58 C39 51, 31 49, 25 53" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M43 23 L53 17 L53 75 M53 49 C62 44, 74 49, 74 61 C74 73, 62 77, 53 73" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;

    // ==========================================
    // 1. CUSTOM RETRO DROPDOWN LOGIC
    // ==========================================
    function toggleAreaDropdown() {
      const menu = document.getElementById('area-dropdown-menu');
      const chevron = document.getElementById('area-chevron');
      document.getElementById('datetime-popover').classList.add('hidden');
      document.getElementById('datetime-chevron').classList.remove('rotate-180');

      menu.classList.toggle('hidden');
      chevron.classList.toggle('rotate-180');
    }

    function selectArea(value) {
      document.getElementById('cust-area').value = value;
      document.getElementById('area-selected-label').textContent = value;
      document.getElementById('area-selected-label').classList.remove('area-placeholder');
      clearFieldError('area');

      document.querySelectorAll('.area-option').forEach(opt => {
        const isMatch = opt.textContent.includes(value);
        opt.classList.toggle('bg-primary-light/60', isMatch);
        opt.classList.toggle('text-primary-deep', isMatch);
        opt.classList.toggle('bg-white', !isMatch);
        opt.classList.toggle('text-ink', !isMatch);
        opt.querySelector('.check-mark').classList.toggle('hidden', !isMatch);
      });

      toggleAreaDropdown();
    }

    // ==========================================
    // 2. CUSTOM RETRO DATE & TIME PICKER LOGIC
    // ==========================================
    let selectedDateLabel = 'Hôm nay';
    let selectedSlotLabel = '';
    let chosenDate = new Date();


    function toggleDateTimePicker() {
      const popover = document.getElementById('datetime-popover');
      const chevron = document.getElementById('datetime-chevron');
      document.getElementById('area-dropdown-menu').classList.add('hidden');
      document.getElementById('area-chevron').classList.remove('rotate-180');

      popover.classList.toggle('hidden');
      chevron.classList.toggle('rotate-180');
    }

    function selectPartyDate(type, btnEl) {
      document.querySelectorAll('.date-tab').forEach(b => {
        b.classList.remove('active', 'bg-primary', 'text-white', 'border-ink');
        b.classList.add('bg-white', 'text-ink', 'border-ink/25');
      });
      if (btnEl) {
        btnEl.classList.add('active', 'bg-primary', 'text-white', 'border-ink');
        btnEl.classList.remove('bg-white', 'text-ink', 'border-ink/25');
      }

      const now = new Date();
      if (type === 'today') {
        chosenDate = now;
        selectedDateLabel = `Hôm nay (${now.getDate()}/${now.getMonth() + 1})`;
      } else if (type === 'tomorrow') {
        const tmr = new Date(now);
        tmr.setDate(now.getDate() + 1);
        chosenDate = tmr;
        selectedDateLabel = `Ngày mai (${tmr.getDate()}/${tmr.getMonth() + 1})`;
      }
      document.getElementById('selected-date-text').textContent = selectedDateLabel;
      updateFinalDateTimeValue();
    }

    function selectCustomCalendarDate(isoDate) {
      if (!isoDate) return;
      const [y, m, d] = isoDate.split('-');
      chosenDate = new Date(+y, +m-1, +d);
      selectedDateLabel = `Ngày ${d}/${m}/${y}`;
      document.getElementById('selected-date-text').textContent = selectedDateLabel;

      document.querySelectorAll('.date-tab').forEach(b => {
        b.classList.remove('active', 'bg-primary', 'text-white', 'border-ink');
        b.classList.add('bg-white', 'text-ink', 'border-ink/25');
      });
      document.getElementById('custom-date-trigger').classList.add('active');
      updateFinalDateTimeValue();
    }

    function selectTimeSlot(slot) {
      selectedSlotLabel = slot;
      document.querySelectorAll('.time-slot').forEach(btn => {
        const isSelected = btn.textContent.includes(slot.replace('Giao ngay (30–45p)', 'Giao ngay'));
        btn.setAttribute('aria-pressed', String(isSelected));
      });

      updateFinalDateTimeValue();
      clearFieldError('time');
      toggleDateTimePicker();
    }

    function updateFinalDateTimeValue() {
      if (!selectedSlotLabel) return;
      const fullVal = `${selectedSlotLabel} • ${selectedDateLabel}`;
      document.getElementById('cust-time').value = fullVal;
      const displayEl = document.getElementById('datetime-display');
      displayEl.textContent = fullVal;
      displayEl.classList.remove('area-placeholder');
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('#calendar-dialog') || e.target.closest('#custom-date-trigger')) return;
      const areaDrop = document.getElementById('custom-area-dropdown');
      const areaMenu = document.getElementById('area-dropdown-menu');
      if (areaDrop && !areaDrop.contains(e.target) && !areaMenu.classList.contains('hidden')) {
        areaMenu.classList.add('hidden');
        document.getElementById('area-chevron').classList.remove('rotate-180');
      }

      const dtPicker = document.getElementById('custom-datetime-picker');
      const dtPopover = document.getElementById('datetime-popover');
      if (dtPicker && !dtPicker.contains(e.target) && !dtPopover.classList.contains('hidden')) {
        dtPopover.classList.add('hidden');
        document.getElementById('datetime-chevron').classList.remove('rotate-180');
      }
    });

    // ==========================================
    // 3. STRICT FORM VALIDATION
    // ==========================================
    function setFieldError(fieldKey, isError) {
      const errEl = document.getElementById(`err-${fieldKey}`);
      const inputEl = fieldKey === 'area' ? document.getElementById('area-dropdown-btn') : fieldKey === 'time' ? document.getElementById('datetime-btn') : document.getElementById(`cust-${fieldKey}`);
      const wrapperEl = fieldKey === 'area' ? document.getElementById('custom-area-dropdown') : fieldKey === 'time' ? document.getElementById('custom-datetime-picker') : document.getElementById(`field-${fieldKey}`);

      inputEl.setAttribute('aria-invalid', String(isError));
      if (isError) {
        errEl.classList.remove('hidden');
        inputEl.classList.add('border-berry', 'bg-berry/5');
        inputEl.classList.remove('border-ink/25', 'border-ink');
        wrapperEl.classList.remove('shake-error');
        void wrapperEl.offsetWidth;
        wrapperEl.classList.add('shake-error');
      } else {
        errEl.classList.add('hidden');
        inputEl.classList.remove('border-berry', 'bg-berry/5');
        inputEl.classList.add('border-ink/25');
      }
    }

    function clearFieldError(fieldKey) {
      setFieldError(fieldKey, false);
    }

    function validateOrderForm() {
      const nameVal = document.getElementById('cust-name').value.trim();
      const rawPhone = document.getElementById('cust-phone').value.replace(/\s+/g, '');
      const addressVal = document.getElementById('cust-address').value.trim();
      const timeVal = document.getElementById('cust-time').value.trim();

      const vnPhoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;

      let isValid = true;
      let firstInvalidEl = null;

      if (nameVal.length < 2) {
        setFieldError('name', true);
        isValid = false;
        firstInvalidEl = firstInvalidEl || document.getElementById('cust-name');
      } else {
        setFieldError('name', false);
      }

      if (!vnPhoneRegex.test(rawPhone)) {
        setFieldError('phone', true);
        isValid = false;
        firstInvalidEl = firstInvalidEl || document.getElementById('cust-phone');
      } else {
        setFieldError('phone', false);
      }

      if (!['Vinhomes Grand Park', 'Linh Xuân (Thủ Đức cũ)'].includes(document.getElementById('cust-area').value)) {
        setFieldError('area', true);
        isValid = false;
        firstInvalidEl = firstInvalidEl || document.getElementById('area-dropdown-btn');
      } else {
        setFieldError('area', false);
      }

      if (addressVal.length < 6) {
        setFieldError('address', true);
        isValid = false;
        firstInvalidEl = firstInvalidEl || document.getElementById('cust-address');
      } else {
        setFieldError('address', false);
      }

      if (!timeVal) {
        setFieldError('time', true);
        isValid = false;
        firstInvalidEl = firstInvalidEl || document.getElementById('datetime-btn');
      } else {
        setFieldError('time', false);
      }

      if (!isValid && firstInvalidEl) {
        firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const feedback = document.getElementById('order-feedback');
        feedback.textContent = '⚠ Vui lòng kiểm tra lại các mục được đánh dấu đỏ bên trái nhé!';
        feedback.className = 'text-center text-[11px] text-berry font-sans font-semibold pt-1';
        feedback.classList.remove('hidden');
      }

      return isValid;
    }

    // ==========================================
    // 4. MENU & CART LOGIC
    // ==========================================
    const groovyIllustrations = {"berry-fizz": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" class=\"groovy-art\" aria-hidden=\"true\"><rect width=\"360\" height=\"210\" fill=\"#efd0d2\"/><rect x=\"9\" y=\"9\" width=\"342\" height=\"192\" fill=\"none\" stroke=\"#994a3b\" stroke-opacity=\".55\" stroke-width=\".8\"/><text x=\"22\" y=\"43\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"9\" font-weight=\"700\" >NO. 01 / BÔN BAR</text><text x=\"22\" y=\"76\" fill=\"#994a3b\" font-family=\"Fraunces, serif\" font-size=\"31\" font-weight=\"700\" letter-spacing=\"-1\">BERRY</text><text x=\"22\" y=\"101\" fill=\"#994a3b\" font-family=\"Caveat, serif\" font-size=\"20\" font-weight=\"700\" >a little blush</text><g transform=\"translate(214 110) rotate(-10) scale(1.1)\"><path d=\"M-34 -64Q0 -69 34 -63L26 65Q0 72 -26 64Z\" fill=\"#a6b9b7\" fill-opacity=\".38\" stroke=\"#286861\" stroke-width=\"1.7\"/><path d=\"M-29 -30Q0 -22 29 -30L23 58Q0 65 -23 57Z\" fill=\"#be5941\" fill-opacity=\".85\"/><path d=\"M-22 -20l18 -7 10 19 -19 9ZM5 13l17 -5 4 19 -18 6Z\" fill=\"#faecd7\" opacity=\".78\"/><path d=\"M9 30L24 -83\" stroke=\"#be5941\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(310 48)\"><path d=\"M-20 0Q-20 -20 0 -20Q20 -20 20 0Q20 20 0 20Q-20 20 -20 0\" fill=\"#e7bd65\" stroke=\"#69463b\" stroke-width=\"1.2\"/><circle r=\"16\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"1.8\"/><path d=\"M0 -15V15M-15 0H15M-12.8 -12.8L12.8 12.8M-12.8 12.8L12.8 -12.8\" stroke=\"#faecd7\" stroke-width=\"1.5\"/></g><path d=\"M33 138q2 10 11 12q-9 2 -11 12q-2 -10 -11 -12q9 -2 11 -12Z\" fill=\"#994a3b\"/><text x=\"22\" y=\"185\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"8\" font-weight=\"700\" >CRAFT / HOME PARTY</text></svg>", "sunset-couple": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" class=\"groovy-art\" aria-hidden=\"true\"><rect width=\"360\" height=\"210\" fill=\"#f1dfb6\"/><rect x=\"9\" y=\"9\" width=\"342\" height=\"192\" fill=\"none\" stroke=\"#994a3b\" stroke-opacity=\".55\" stroke-width=\".8\"/><text x=\"22\" y=\"43\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"9\" font-weight=\"700\" >NO. 02 / BÔN BAR</text><text x=\"22\" y=\"76\" fill=\"#994a3b\" font-family=\"Fraunces, serif\" font-size=\"31\" font-weight=\"700\" letter-spacing=\"-1\">VELVET</text><text x=\"22\" y=\"101\" fill=\"#994a3b\" font-family=\"Caveat, serif\" font-size=\"20\" font-weight=\"700\" >a perfect pair</text><g transform=\"translate(169 131) rotate(-13) scale(0.65)\"><path d=\"M-61 -37Q-5 -47 60 -38Q48 4 5 23L4 65Q34 67 36 75Q0 82 -36 75Q-31 67 -4 65L-5 23Q-47 7 -61 -37Z\" fill=\"#a8bec0\" fill-opacity=\".45\" stroke=\"#286861\" stroke-width=\"1.6\"/><path d=\"M-53 -25Q-3 -13 51 -25Q36 6 0 15Q-36 5 -53 -25Z\" fill=\"#b87753\"/><path d=\"M-60 -38Q0 -29 60 -38M-48 -30Q-43 -13 -27 -4\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M18 -5L41 -66\" stroke=\"#69463b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"20\" cy=\"-10\" rx=\"10\" ry=\"12\" fill=\"#78894e\" transform=\"rotate(25 20 -10)\"/><circle cx=\"24\" cy=\"-14\" r=\"3\" fill=\"#be5941\"/></g><g transform=\"translate(235 111) rotate(12) scale(0.92)\"><path d=\"M-61 -37Q-5 -47 60 -38Q48 4 5 23L4 65Q34 67 36 75Q0 82 -36 75Q-31 67 -4 65L-5 23Q-47 7 -61 -37Z\" fill=\"#a8bec0\" fill-opacity=\".45\" stroke=\"#286861\" stroke-width=\"1.6\"/><path d=\"M-53 -25Q-3 -13 51 -25Q36 6 0 15Q-36 5 -53 -25Z\" fill=\"#cb9b55\"/><path d=\"M-60 -38Q0 -29 60 -38M-48 -30Q-43 -13 -27 -4\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M18 -5L41 -66\" stroke=\"#69463b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"20\" cy=\"-10\" rx=\"10\" ry=\"12\" fill=\"#78894e\" transform=\"rotate(25 20 -10)\"/><circle cx=\"24\" cy=\"-14\" r=\"3\" fill=\"#be5941\"/></g><g transform=\"translate(310 48)\"><path d=\"M-20 0Q-20 -20 0 -20Q20 -20 20 0Q20 20 0 20Q-20 20 -20 0\" fill=\"#e7bd65\" stroke=\"#69463b\" stroke-width=\"1.2\"/><circle r=\"16\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"1.8\"/><path d=\"M0 -15V15M-15 0H15M-12.8 -12.8L12.8 12.8M-12.8 12.8L12.8 -12.8\" stroke=\"#faecd7\" stroke-width=\"1.5\"/></g><path d=\"M33 138q2 10 11 12q-9 2 -11 12q-2 -10 -11 -12q9 -2 11 -12Z\" fill=\"#994a3b\"/><text x=\"22\" y=\"185\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"8\" font-weight=\"700\" >CRAFT / HOME PARTY</text></svg>", "tropical-party": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" class=\"groovy-art\" aria-hidden=\"true\"><rect width=\"360\" height=\"210\" fill=\"#c9ddd0\"/><rect x=\"9\" y=\"9\" width=\"342\" height=\"192\" fill=\"none\" stroke=\"#286861\" stroke-opacity=\".55\" stroke-width=\".8\"/><text x=\"22\" y=\"43\" fill=\"#286861\" font-family=\"Space Mono, serif\" font-size=\"9\" font-weight=\"700\" >NO. 03 / BÔN BAR</text><text x=\"22\" y=\"76\" fill=\"#286861\" font-family=\"Fraunces, serif\" font-size=\"31\" font-weight=\"700\" letter-spacing=\"-1\">TROPICAL</text><text x=\"22\" y=\"101\" fill=\"#286861\" font-family=\"Caveat, serif\" font-size=\"20\" font-weight=\"700\" >pour &amp; share</text><g transform=\"translate(232 105) rotate(-3) scale(1.1)\"><path d=\"M-48 -57Q-54 -48 -51 -35L-49 47Q-45 59 0 59Q45 59 49 47L51 -35Q53 -48 48 -57Z\" fill=\"#d4ddd3\" stroke=\"#286861\" stroke-width=\"1.6\"/><path d=\"M-44 -17Q0 -9 44 -17L43 44Q0 55 -43 44Z\" fill=\"#e7bd65\"/><rect x=\"-48\" y=\"-65\" width=\"96\" height=\"12\" rx=\"5\" fill=\"#e7bd65\" stroke=\"#69463b\" stroke-width=\"1.3\"/><path d=\"M-7 35H17V44H8V58H-7Z\" fill=\"#faecd7\" stroke=\"#69463b\" stroke-width=\"1.5\"/><path d=\"M-37 61H37L43 72H-43Z\" fill=\"#286861\"/><path d=\"M-32 -42V28\" stroke=\"#faecd7\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(310 48)\"><path d=\"M-20 0Q-20 -20 0 -20Q20 -20 20 0Q20 20 0 20Q-20 20 -20 0\" fill=\"#e7bd65\" stroke=\"#69463b\" stroke-width=\"1.2\"/><circle r=\"16\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"1.8\"/><path d=\"M0 -15V15M-15 0H15M-12.8 -12.8L12.8 12.8M-12.8 12.8L12.8 -12.8\" stroke=\"#faecd7\" stroke-width=\"1.5\"/></g><path d=\"M33 138q2 10 11 12q-9 2 -11 12q-2 -10 -11 -12q9 -2 11 -12Z\" fill=\"#286861\"/><text x=\"22\" y=\"185\" fill=\"#286861\" font-family=\"Space Mono, serif\" font-size=\"8\" font-weight=\"700\" >CRAFT / HOME PARTY</text></svg>", "emerald-sour": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" class=\"groovy-art\" aria-hidden=\"true\"><rect width=\"360\" height=\"210\" fill=\"#dce1b8\"/><rect x=\"9\" y=\"9\" width=\"342\" height=\"192\" fill=\"none\" stroke=\"#286861\" stroke-opacity=\".55\" stroke-width=\".8\"/><text x=\"190\" y=\"43\" fill=\"#286861\" font-family=\"Space Mono, serif\" font-size=\"9\" font-weight=\"700\" >NO. 04 / BÔN BAR</text><text x=\"190\" y=\"76\" fill=\"#286861\" font-family=\"Fraunces, serif\" font-size=\"31\" font-weight=\"700\" letter-spacing=\"-1\">KIWI</text><text x=\"190\" y=\"101\" fill=\"#286861\" font-family=\"Caveat, serif\" font-size=\"20\" font-weight=\"700\" >fresh &amp; bright</text><g transform=\"translate(102 107) rotate(9) scale(1.1)\"><path d=\"M-34 -64Q0 -69 34 -63L26 65Q0 72 -26 64Z\" fill=\"#a6b9b7\" fill-opacity=\".38\" stroke=\"#286861\" stroke-width=\"1.7\"/><path d=\"M-29 -30Q0 -22 29 -30L23 58Q0 65 -23 57Z\" fill=\"#78894e\" fill-opacity=\".85\"/><path d=\"M-22 -20l18 -7 10 19 -19 9ZM5 13l17 -5 4 19 -18 6Z\" fill=\"#faecd7\" opacity=\".78\"/><path d=\"M9 30L24 -83\" stroke=\"#be5941\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 48)\"><path d=\"M-20 0Q-20 -20 0 -20Q20 -20 20 0Q20 20 0 20Q-20 20 -20 0\" fill=\"#9ca45f\" stroke=\"#69463b\" stroke-width=\"1.2\"/><circle r=\"16\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"1.8\"/><path d=\"M0 -15V15M-15 0H15M-12.8 -12.8L12.8 12.8M-12.8 12.8L12.8 -12.8\" stroke=\"#faecd7\" stroke-width=\"1.5\"/></g><path d=\"M319 138q2 10 11 12q-9 2 -11 12q-2 -10 -11 -12q9 -2 11 -12Z\" fill=\"#286861\"/><text x=\"190\" y=\"185\" fill=\"#286861\" font-family=\"Space Mono, serif\" font-size=\"8\" font-weight=\"700\" >CRAFT / HOME PARTY</text></svg>", "crimson-party": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" class=\"groovy-art\" aria-hidden=\"true\"><rect width=\"360\" height=\"210\" fill=\"#ecd0b9\"/><rect x=\"9\" y=\"9\" width=\"342\" height=\"192\" fill=\"none\" stroke=\"#994a3b\" stroke-opacity=\".55\" stroke-width=\".8\"/><text x=\"190\" y=\"43\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"9\" font-weight=\"700\" >NO. 05 / BÔN BAR</text><text x=\"190\" y=\"76\" fill=\"#994a3b\" font-family=\"Fraunces, serif\" font-size=\"23\" font-weight=\"700\" letter-spacing=\"-1\">RED VELVET</text><text x=\"190\" y=\"101\" fill=\"#994a3b\" font-family=\"Caveat, serif\" font-size=\"20\" font-weight=\"700\" >made to share</text><g transform=\"translate(115 105) rotate(3) scale(1.1)\"><path d=\"M-48 -57Q-54 -48 -51 -35L-49 47Q-45 59 0 59Q45 59 49 47L51 -35Q53 -48 48 -57Z\" fill=\"#d4ddd3\" stroke=\"#286861\" stroke-width=\"1.6\"/><path d=\"M-44 -17Q0 -9 44 -17L43 44Q0 55 -43 44Z\" fill=\"#a94b58\"/><rect x=\"-48\" y=\"-65\" width=\"96\" height=\"12\" rx=\"5\" fill=\"#e7bd65\" stroke=\"#69463b\" stroke-width=\"1.3\"/><path d=\"M-7 35H17V44H8V58H-7Z\" fill=\"#faecd7\" stroke=\"#69463b\" stroke-width=\"1.5\"/><path d=\"M-37 61H37L43 72H-43Z\" fill=\"#286861\"/><path d=\"M-32 -42V28\" stroke=\"#faecd7\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 48)\"><path d=\"M-20 0Q-20 -20 0 -20Q20 -20 20 0Q20 20 0 20Q-20 20 -20 0\" fill=\"#e7bd65\" stroke=\"#69463b\" stroke-width=\"1.2\"/><circle r=\"16\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"1.8\"/><path d=\"M0 -15V15M-15 0H15M-12.8 -12.8L12.8 12.8M-12.8 12.8L12.8 -12.8\" stroke=\"#faecd7\" stroke-width=\"1.5\"/></g><path d=\"M319 138q2 10 11 12q-9 2 -11 12q-2 -10 -11 -12q9 -2 11 -12Z\" fill=\"#994a3b\"/><text x=\"190\" y=\"185\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"8\" font-weight=\"700\" >CRAFT / HOME PARTY</text></svg>", "lychee-rose": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" class=\"groovy-art\" aria-hidden=\"true\"><rect width=\"360\" height=\"210\" fill=\"#e4d1df\"/><rect x=\"9\" y=\"9\" width=\"342\" height=\"192\" fill=\"none\" stroke=\"#994a3b\" stroke-opacity=\".55\" stroke-width=\".8\"/><text x=\"22\" y=\"43\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"9\" font-weight=\"700\" >NO. 06 / BÔN BAR</text><text x=\"22\" y=\"76\" fill=\"#994a3b\" font-family=\"Fraunces, serif\" font-size=\"31\" font-weight=\"700\" letter-spacing=\"-1\">ROSÉ</text><text x=\"22\" y=\"101\" fill=\"#994a3b\" font-family=\"Caveat, serif\" font-size=\"20\" font-weight=\"700\" >a soft little sip</text><g transform=\"translate(231 102) rotate(-12) scale(1.1)\"><path d=\"M-61 -37Q-5 -47 60 -38Q48 4 5 23L4 65Q34 67 36 75Q0 82 -36 75Q-31 67 -4 65L-5 23Q-47 7 -61 -37Z\" fill=\"#a8bec0\" fill-opacity=\".45\" stroke=\"#286861\" stroke-width=\"1.6\"/><path d=\"M-53 -25Q-3 -13 51 -25Q36 6 0 15Q-36 5 -53 -25Z\" fill=\"#c985a0\"/><path d=\"M-60 -38Q0 -29 60 -38M-48 -30Q-43 -13 -27 -4\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M18 -5L41 -66\" stroke=\"#69463b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"20\" cy=\"-10\" rx=\"10\" ry=\"12\" fill=\"#78894e\" transform=\"rotate(25 20 -10)\"/><circle cx=\"24\" cy=\"-14\" r=\"3\" fill=\"#be5941\"/></g><g transform=\"translate(310 48)\"><path d=\"M-20 0Q-20 -20 0 -20Q20 -20 20 0Q20 20 0 20Q-20 20 -20 0\" fill=\"#e7bd65\" stroke=\"#69463b\" stroke-width=\"1.2\"/><circle r=\"16\" fill=\"none\" stroke=\"#faecd7\" stroke-width=\"1.8\"/><path d=\"M0 -15V15M-15 0H15M-12.8 -12.8L12.8 12.8M-12.8 12.8L12.8 -12.8\" stroke=\"#faecd7\" stroke-width=\"1.5\"/></g><path d=\"M33 138q2 10 11 12q-9 2 -11 12q-2 -10 -11 -12q9 -2 11 -12Z\" fill=\"#994a3b\"/><text x=\"22\" y=\"185\" fill=\"#994a3b\" font-family=\"Space Mono, serif\" font-size=\"8\" font-weight=\"700\" >CRAFT / HOME PARTY</text></svg>"};
    // Keep the original illustrations for cart thumbnails. Wrap only menu artwork.
    function motionArtwork(id) {
      const original = groovyIllustrations[id];
      const drinkCount = id === 'sunset-couple' ? 2 : 1;
      let index = 0;
      const art = original.replace(/<g transform="[^"]+">[\s\S]*?<\/g>/g, group => {
        const i = index++;
        return `<g class="${i < drinkCount ? 'motion-drink motion-drink-' + i : 'motion-garnish'}">${group}</g>`;
      });
      const sparkle = (x,y,c) => `<path d="M${x} ${y-7}q1 5 6 7q-5 1 -6 7q-1 -6 -6 -7q5 -2 6 -7Z" fill="${c}"/>`;
      const bubble = (x,y,r,c,d) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1.8" style="--delay:${d}s"/>`;
      const drop = (x,y,d) => `<path d="M${x} ${y-5}q-7 9 0 11q7 -2 0 -11Z" fill="#b87753" style="--delay:${d}s"/>`;
      const petal = (x,y,d) => `<path d="M${x} ${y}q-9 -9 -12 0q3 9 12 0Z" fill="#c985a0" style="--delay:${d}s"/>`;
      const particles = {
        'berry-fizz': bubble(186,51,4,'#994a3b',0)+bubble(211,42,5,'#994a3b',.12)+bubble(244,65,3,'#994a3b',.24),
        'sunset-couple': sparkle(203,65,'#a94733')+sparkle(186,43,'#286861')+sparkle(224,36,'#b87753'),
        'tropical-party': drop(251,166,0)+drop(251,172,.13)+drop(251,178,.24),
        'emerald-sour': bubble(75,45,4,'#52683c',0)+bubble(109,37,5,'#52683c',.1)+bubble(132,55,3,'#52683c',.2),
        'crimson-party': sparkle(62,62,'#a94733')+sparkle(169,76,'#b87753')+sparkle(161,134,'#286861'),
        'lychee-rose': petal(188,63,0)+petal(256,53,.1)+petal(270,92,.22)
      };
      return art.replace('</svg>', `<g class="motion-particles" aria-hidden="true">${particles[id] || ''}</g></svg>`);
    }

    let activeDrinkId = null;
    const menuGrid = document.getElementById('menu-grid');
    function activateDrink(card) {
      if (activeDrinkId === card.dataset.drink) return;
      activeDrinkId = card.dataset.drink;
      menuGrid.querySelectorAll('[data-drink]').forEach(el => el.classList.toggle('is-selected-drink', el === card));
    }
    menuGrid.addEventListener('click', event => {
      if (event.target.closest('button, a, input, select, textarea')) return;
      const card = event.target.closest('[data-drink]');
      if (card && menuGrid.contains(card)) activateDrink(card);
    });
    menuGrid.addEventListener('keydown', event => {
      if (event.target.matches('[data-drink]') && ['Enter', ' '].includes(event.key)) {
        event.preventDefault(); activateDrink(event.target);
      }
    });
    function renderMenu(filter = 'all', changedId = null) {
      const grid = document.getElementById('menu-grid');
      const filtered = filter === 'all' ? menuItems : menuItems.filter(i => i.vibe === filter);
      if (!filtered.some(item => item.id === activeDrinkId)) activeDrinkId = null;

      const markup = filtered.map(item => {
        const qty = cart[item.id] ? cart[item.id].qty : 0;
        const flavorPills = item.notes.map(note => `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-ink/25 text-[11px] font-medium text-ink shadow-[1.5px_1.5px_0px_rgba(22,27,27,0.12)]">
            <span class="text-primary-dark text-[9px]">✦</span>${note}
          </span>
        `).join('');

        return `
          <div tabindex="0" data-drink="${item.id}" class="retro-card bg-cream rounded-2xl p-5 flex flex-col justify-between ${activeDrinkId === item.id ? 'is-selected-drink' : ''}">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3.5">
                <span class="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-primary-light border border-primary/50 text-primary-deep font-bold">
                  ${item.tag}
                </span>
                <span class="font-mono font-bold text-base text-ink">${formatVND(item.price)}</span>
              </div>

              <div class="groovy-product">${motionArtwork(item.id)}</div>
              <div class="groovy-product-title"><span class="font-mono text-[10px] uppercase font-bold">${item.size}</span><h3 class="font-serif font-bold text-3xl leading-none mt-1">${item.name}</h3></div>

              <div class="mb-5 p-3 rounded-xl bg-creamDark/70 border border-dashed border-ink/30">
                <div class="flex items-center justify-between mb-2">
                  <span class="font-mono text-[9px] uppercase tracking-widest text-primary-deep font-bold">TASTING NOTES</span>
                  <span class="font-mono text-[9px] text-ink/70 font-semibold">${item.profile}</span>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${flavorPills}
                </div>
              </div>
            </div>

            <div class="pt-1">
              ${qty === 0 ? `
                <button onclick="updateCart('${item.id}', 1)" class="btn-add-retro group w-full py-2.5 px-4 rounded-xl bg-white hover:bg-primary text-ink hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-between cursor-pointer">
                  <span class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-primary group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4 4h16l-8 9-8-9z"/>
                      <path d="M12 13v7"/>
                      <path d="M8 20h8"/>
                    </svg>
                    <span>Thêm vào tiệc</span>
                  </span>
                  <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-primary-light text-primary-deep group-hover:bg-ink group-hover:text-cream transition-colors">
                    ADD ✦
                  </span>
                </button>
              ` : `
                <div class="w-full flex items-center justify-between bg-primary text-white border-2 border-ink shadow-[3px_3px_0px_#161B1B] rounded-xl px-3 py-1.5">
                  <button onclick="updateCart('${item.id}', -1)" class="w-7 h-7 rounded-lg bg-primary-dark hover:bg-ink font-mono font-bold cursor-pointer transition-colors">-</button>
                  <span class="font-mono text-xs font-bold tracking-wide">${qty} MÓN TRONG TIỆC</span>
                  <button onclick="updateCart('${item.id}', 1)" class="w-7 h-7 rounded-lg bg-primary-dark hover:bg-ink font-mono font-bold cursor-pointer transition-colors">+</button>
                </div>
              `}
            </div>
          </div>
        `;
      }).join('');
      // Replace only the changed card so other artwork animations are not interrupted.
      if (changedId) {
        const previous = grid.querySelector(`[data-drink="${changedId}"]`);
        if (!previous) return;
        const template = document.createElement('template');
        template.innerHTML = markup;
        const next = template.content.querySelector(`[data-drink="${changedId}"]`);
        if (next) previous.replaceWith(next);
      } else {
        grid.innerHTML = markup;
      }
    }

    function updateCart(id, delta) {
      const wasEmpty = Object.keys(cart).length === 0;
      const wasNew = !cart[id];
      const product = menuItems.find(i => i.id === id);
      if (!cart[id]) {
        cart[id] = { ...product, qty: 0 };
      }
      cart[id].qty += delta;
      if (cart[id].qty <= 0) {
        delete cart[id];
      }
      
      const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
      renderMenu(activeFilter, id);
      renderCart();
      window.bonReceiptPrint?.({id, delta, wasEmpty, wasNew, empty: Object.keys(cart).length === 0});

    }

    function renderCart() {
      const itemsContainer = document.getElementById('cart-items');
      const keys = Object.keys(cart);
      let total = 0;
      let totalCount = 0;

      if (keys.length === 0) {
        itemsContainer.innerHTML = `<div class="cart-empty"><strong>Giỏ tiệc đang trống</strong><br><a href="#menu">Khám phá menu cocktail</a></div>`;
      } else {
        itemsContainer.innerHTML = keys.map(k => {
          const item = cart[k];
          const sub = item.price * item.qty;
          total += sub;
          totalCount += item.qty;
          return `
            <div class="cart-line" data-print-drink="${item.id}">
              <div class="cart-thumb">${groovyIllustrations[item.id]}</div>
              <div class="cart-info">
                <div class="cart-meta">
                  <div class="cart-line-title">${item.name}</div>
                  <div class="cart-size">${item.size}</div>
                </div>
                <button type="button" class="cart-remove" aria-label="Xóa món ${item.name}" title="Xóa món" onclick="updateCart('${item.id}', -${item.qty})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2Q22 1 22 12Q23 23 12 22Q1 23 2 12Q1 2 12 2Z" fill="#efd0c4" stroke="#a94733" stroke-width=".8"/><path d="M8 8L16 16M16 8L8 16" fill="none" stroke="#a94733" stroke-width="1.6" stroke-linecap="round"/></svg></button>
                <div class="cart-controls">
                  <div class="cart-qty" role="group" aria-label="Số lượng ${item.name}">
                    <button type="button" aria-label="Giảm số lượng ${item.name}" onclick="updateCart('${item.id}', -1)">−</button>
                    <div class="cart-count"><span>${String(item.qty).padStart(2,'0')}</span><div class="cart-meter" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<item.qty?'on':''}"></i>`).join('')}</div></div>
                    <button type="button" aria-label="Tăng số lượng ${item.name}" onclick="updateCart('${item.id}', 1)">+</button>
                  </div>
                  <strong class="cart-price">${formatVND(sub)}</strong>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }

      document.getElementById('cart-total').textContent = formatVND(total);
      document.getElementById('header-badge').textContent = totalCount;
      document.getElementById('sticky-count').textContent = totalCount;
      document.getElementById('sticky-total').textContent = formatVND(total);

      const stickyBar = document.getElementById('sticky-bar');
      if (totalCount > 0) {
        stickyBar.classList.remove('translate-y-28', 'opacity-0');
      } else {
        stickyBar.classList.add('translate-y-28', 'opacity-0');
      }
    }

    function buildOrderMessage() {
      const name = document.getElementById('cust-name').value.trim();
      const phone = document.getElementById('cust-phone').value.trim();
      const area = document.getElementById('cust-area').value;
      const address = document.getElementById('cust-address').value.trim();
      const time = document.getElementById('cust-time').value.trim();
      const note = document.getElementById('cust-note').value.trim() || 'Không có';

      const keys = Object.keys(cart);
      let itemsText = '';
      let total = 0;

      if (keys.length === 0) {
        itemsText = '- Tư vấn giúp mình menu cocktail nhé!';
      } else {
        keys.forEach(k => {
          const item = cart[k];
          const sub = item.price * item.qty;
          total += sub;
          itemsText += `- ${item.name} (${item.size}) x${item.qty}: ${formatVND(sub)}\n`;
        });
      }

      return `ĐƠN SHIP TIỆC BÔN BAR (6 PM - 2 AM)\n` +
             `------------------------\n` +
             `• Khách: ${name}\n` +
             `• SĐT: ${phone}\n` +
             `• Khu vực: ${area}\n` +
             `• Địa chỉ: ${address}\n` +
             `• Thời gian nhận: ${time}\n` +
             `• Ghi chú: ${note}\n` +
             `------------------------\n` +
             `Danh sách món:\n${itemsText}` +
             (total > 0 ? `Tổng tạm tính: ${formatVND(total)}` : '');
    }

    function submitViaZalo() {
      if (!validateOrderForm()) return;

      const msg = buildOrderMessage();
      navigator.clipboard?.writeText(msg);

      const feedback = document.getElementById('order-feedback');
      feedback.textContent = '✓ Thông tin hợp lệ! Đã sao chép phiếu tiệc, đang mở Zalo Bôn Bar...';
      feedback.className = 'text-center text-[11px] text-primary-dark font-sans font-semibold pt-1';
      feedback.classList.remove('hidden');

      setTimeout(() => {
        window.open('https://zalo.me/', '_blank');
      }, 600);
    }

    function submitViaEmail() {
      if (!validateOrderForm()) return;

      const msg = buildOrderMessage();
      const subject = encodeURIComponent('[BÔN BAR - SHIP ONLY] Đơn đặt tiệc mới');
      const body = encodeURIComponent(msg);
      
      const feedback = document.getElementById('order-feedback');
      feedback.textContent = '✓ Đang mở ứng dụng Email để gửi đơn tới bonbar.homeparty@gmail.com...';
      feedback.className = 'text-center text-[11px] text-primary-dark font-sans font-semibold pt-1';
      feedback.classList.remove('hidden');

      window.location.href = `mailto:bonbar.homeparty@gmail.com?subject=${subject}&body=${body}`;
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.remove('active', 'bg-primary', 'text-white', 'border-ink', 'shadow-[2px_2px_0px_#161B1B]');
          b.classList.add('bg-cream', 'text-ink', 'border-ink/30');
        });
        btn.classList.add('active', 'bg-primary', 'text-white', 'border-ink', 'shadow-[2px_2px_0px_#161B1B]');
        btn.classList.remove('bg-cream', 'text-ink', 'border-ink/30');
        renderMenu(btn.dataset.filter);
      });
    });

    document.addEventListener('mousemove', (e) => {
      const heroEl = document.getElementById('hero-parallax');
      if (!heroEl || window.innerWidth < 1024) return;
      const x = (window.innerWidth / 2 - e.pageX) / 45;
      const y = (window.innerHeight / 2 - e.pageY) / 45;
      heroEl.style.transform = `translate(${x}px, ${y}px)`;
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    selectPartyDate('today', document.querySelector('.date-tab'));
    renderMenu();
    renderCart();
  