const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwca2HsnPd_Yxl7oJop8_cZtGXHqzBueP23LZoDEXlnY7qwworGZOHt9qHw_GeQ2TcC/exec';

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const firstName = (firstNameInput ? firstNameInput.value : '').trim();
    const lastName = (lastNameInput ? lastNameInput.value : '').trim();
    const email = (emailInput ? emailInput.value : '').trim();
    const planningNode = document.querySelector('input[name="planning"]:checked');
    const planning = planningNode ? planningNode.value : '';
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    let valid = true;

    if (!firstName) {
      if (firstNameErr) firstNameErr.classList.remove('hidden');
      valid = false;
    } else if (firstNameErr) {
      firstNameErr.classList.add('hidden');
    }

    if (!lastName) {
      if (lastNameErr) lastNameErr.classList.remove('hidden');
      valid = false;
    } else if (lastNameErr) {
      lastNameErr.classList.add('hidden');
    }

    if (!emailValid) {
      if (emailErr) emailErr.classList.remove('hidden');
      valid = false;
    } else if (emailErr) {
      emailErr.classList.add('hidden');
    }

    if (!planning) {
      if (planningErr) planningErr.classList.remove('hidden');
      valid = false;
    } else if (planningErr) {
      planningErr.classList.add('hidden');
    }

    if (!valid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';
    }

    const payload = {
      firstName,
      lastName,
      email,
      planning,
      serviceFocus: selectedService || 'General Enquiry'
    };

    try {
      await fetch(FORM_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      form.classList.add('hidden');
      if (successBox) successBox.classList.remove('hidden');
      if (successMessage) {
        successMessage.textContent = `We have received your enquiry, ${firstName}. Our team at Sarathi Business Consultancy will reach out to you at ${email}.`;
      }
      if (summaryBox) {
        const serviceRow = selectedService
          ? `<div class="flex justify-between gap-4"><span class="text-espresso-700/70">Service Focus</span><span class="font-semibold text-espresso-900 text-right">${selectedService}</span></div>`
          : '';
        summaryBox.innerHTML = `
          <div class="flex justify-between gap-4"><span class="text-espresso-700/70">Name</span><span class="font-semibold text-espresso-900 text-right">${firstName} ${lastName}</span></div>
          <div class="flex justify-between gap-4"><span class="text-espresso-700/70">Email</span><span class="font-semibold text-espresso-900 text-right">${email}</span></div>
          <div class="flex justify-between gap-4"><span class="text-espresso-700/70">Planning</span><span class="font-semibold text-espresso-900 text-right">${planning}</span></div>
          ${serviceRow}
        `;
      }
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    }
  });
}
