import { Container, Typography, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  { q: "How fast is shipping?", a: "Most orders ship within 24–48 hours. You’ll get a tracking link as soon as it’s on the way." },
  { q: "Do you accept returns?", a: "Yes, within 30 days in original condition. Start from the Returns page." },
  { q: "Does it work offline?", a: "Yes! ShopSwift is a PWA — browse and manage your cart even without a connection." },
  { q: "Is checkout secure?", a: "We use trusted payment processors and best practices to keep your data safe." },
];

export default function FAQ() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight={900} sx={{ mb: 2 }}>FAQ</Typography>
      {faqs.map((f, i) => (
        <Accordion key={i} disableGutters>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography fontWeight={700}>{f.q}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary">{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  );
}
