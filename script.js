 const form = document.getElementById('projectForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const projectData = {
        projectName: document.getElementById('projectName').value,
        clientName: document.getElementById('clientName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        projectType: document.getElementById('projectType').value,
        deadline: document.getElementById('deadline').value,
        description: document.getElementById('description').value,
        notes: document.getElementById('notes').value,
      };

      console.log('Submitted Project Data:', projectData);

      successMessage.style.display = 'block';

      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 4000);

      form.reset();
    });
  

      