const toggleBtn = document.querySelector( '#toggle-btn');
const extraInfo = document.querySelector('#estra-info');

if (toggleBtn && extraInfo) {
  toggleBtn.addEventListener('click', () => {
    const isHidden = extraInfo.hidden;
    extraInfo.hidden = !isHidden;
    toggleBtn.setAttribute ('aria-expand', String(isHidden));
    toggleBtn.textContent =isHidden ? 'Hide Details' :'Show More Details' ;
  });
}

const form = document.querySelector ('#contact-form');
const formStatus = document.querySelector('#form-status');

const fields = [
  { 
    input: document.querySelector('#name"),
    error: document.querySelector('#name-error'),
    message: 'Please enter your name.'
 },
 {
    input: document.querySelector('#email'),
    error: document.querySelector('#email-error'),
    message: 'Please enter your email address.'
 },
 {
    input: document.querySelector('#message'),
    error: document.querySelector('#message-error'),
    message: 'Please enter a message.'
 }
];

if (form && fields.every((field) => field.input && field.error)) {
  form.addEventListener ('submit' , (event) => {
    event.preventDefult();
    let isValid = true;
    field.forEach(({ input, error, message}) =>{
      if (input.value.trim() === '') {
        error.textContent = message; 
        input.setAttribute('Aria-invalid' 'true') ;
        isValid = False;
      }
    });

  if (!isValid) {
    if (formStatus) {
      formStatus.textContent = 'Please fill outall required field.';
    }
    return;
  }
    if (formStatus) {
      formStatus.textContent ='Message validated and ready to send.' ;
    }
    form.rest();
  });
  firlds.forEach(({ input, error}) => {
    input.addEventListener('input', () =>{
      if (input.value.trim() !== '') {
        error.textContent ='' ;
        input.removeAttribute( 'aria-invalid');
      }
    });
  });
}
    
