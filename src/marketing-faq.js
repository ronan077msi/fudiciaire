const faq = document.querySelector('#faq .pf-gestion-faq');
const questions = [...faq.querySelectorAll('details')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const animations = new Map();
let activeQuestion = questions.find((question) => question.open);

function setQuestionOpen(question, open) {
  const answer = question.querySelector('.pf-marketing-faq__answer');
  const start = {
    height: question.open ? `${answer.getBoundingClientRect().height}px` : '0px',
    opacity: question.open ? getComputedStyle(answer).opacity : '0',
  };
  animations.get(question)?.cancel();
  animations.delete(question);

  if (reducedMotion.matches || !answer.animate) {
    question.open = open;
    question.removeAttribute('data-collapsing');
    return;
  }

  question.open = true;
  question.toggleAttribute('data-collapsing', !open);
  const end = {
    height: open ? `${answer.firstElementChild.getBoundingClientRect().height}px` : '0px',
    opacity: open ? '1' : '0',
  };
  const animation = answer.animate([start, end], {
    duration: 200,
    easing: 'cubic-bezier(0.2, 0.7, 0.25, 1)',
    fill: 'both',
  });
  animations.set(question, animation);
  animation.onfinish = () => {
    if (animations.get(question) !== animation) return;
    question.open = open;
    question.removeAttribute('data-collapsing');
    animation.cancel();
    animations.delete(question);
  };
}

faq.addEventListener('click', (event) => {
  const summary = event.target.closest('summary');
  if (!summary) return;
  const question = summary.parentElement;
  event.preventDefault();

  // Keep the native group until interaction. During an exit the old answer still needs to render.
  if (question.hasAttribute('name')) questions.forEach((item) => item.removeAttribute('name'));
  const previousQuestion = activeQuestion;
  activeQuestion = question === previousQuestion ? undefined : question;
  if (previousQuestion) setQuestionOpen(previousQuestion, false);
  if (activeQuestion) setQuestionOpen(activeQuestion, true);
});

reducedMotion.addEventListener('change', () => {
  if (!reducedMotion.matches) return;
  for (const [question, animation] of animations) {
    animation.cancel();
    question.open = question === activeQuestion;
    question.removeAttribute('data-collapsing');
  }
  animations.clear();
});
