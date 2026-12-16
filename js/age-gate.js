window.ALOG = window.ALOG || {};

window.ALOG.ageGate = (() => {
  const { $, calcAge, showToast } = window.ALOG.utils;
  const { state, saveAgeVerified } = window.ALOG.state;

  const showGate = (onSuccess) => {
    if (state.ageVerified) { onSuccess(); return; }
    window.ALOG.ui.openModal('ageGate');
    $('#ageError').classList.add('hidden');
    // max birthdate = сегодня - 18 лет
    const maxD = new Date();
    maxD.setFullYear(maxD.getFullYear() - 18);
    $('#ageBirthdate').max = maxD.toISOString().split('T')[0];
    state._ageGateSuccess = onSuccess;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bd = $('#ageBirthdate').value;
    if (!bd) {
      window.ALOG.auth.setErr(e.target, 'birthdate', 'укажи дату рождения');
      return;
    }
    const age = calcAge(bd);
    if (age >= 18) {
      saveAgeVerified(true);
      window.ALOG.ui.closeModal('ageGate');
      showToast('возраст подтверждён ✓');
      const cb = state._ageGateSuccess;
      state._ageGateSuccess = null;
      if (cb) cb();
    } else {
      $('#ageError').classList.remove('hidden');
      window.ALOG.auth.setErr(e.target, 'birthdate', '');
    }
  };

  const init = () => {
    $('#ageGateForm').addEventListener('submit', handleSubmit);
    // сброс ошибки при вводе
    $('#ageBirthdate').addEventListener('input', () => {
      $('#ageError').classList.add('hidden');
    });
  };

  return { showGate, init };
})();