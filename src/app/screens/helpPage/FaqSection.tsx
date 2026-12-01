import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import { KeyboardArrowDownIcon } from '../../components/icons';
import { faq } from '../../../lib/data/faq';

export function FaqSection() {
  return (
    <section className="help-section" aria-labelledby="help-faq-title">
      <h2 id="help-faq-title">Frequently asked questions</h2>
      {faq.map(({ question, answer }, index) => (
        <Accordion key={question} disableGutters>
          <AccordionSummary id={`help-question-${index}`} aria-controls={`help-answer-${index}`} expandIcon={<KeyboardArrowDownIcon style={{ fontSize: 18 }} />}>
            {question}
          </AccordionSummary>
          <AccordionDetails>{answer}</AccordionDetails>
        </Accordion>
      ))}
    </section>
  );
}
