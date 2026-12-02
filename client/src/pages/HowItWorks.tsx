import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Avatar,  
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SecurityIcon from "@mui/icons-material/Security";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import SchoolIcon from "@mui/icons-material/School";
// import { useState } from "react";

const GridItem = Grid as React.ElementType;

export default function HowItWorks() {
  // const [activeStep, setActiveStep] = useState(0);

  const studentSteps = [
    {
      label: "Connect Your Wallet",
      icon: <AccountBalanceWalletIcon />, 
      description:
        "Connect your MetaMask or any Web3 wallet to the platform.\n\n Make sure you're on the Sepolia testnet.",
      details: [
        "Install MetaMask browser extension",
        "Create or import a wallet",
        "Switch to Sepolia testnet",
        "Click 'Connect Wallet' on our platform",
      ],
    },
    {
      label: "Get Verified as a Student",
      icon: <VerifiedUserIcon />,
      description:
        "Submit your student ID and institution details for verification. This is a one-time process.",
      details: [
        "Click 'Request Verification' button",
        "Upload your student ID or enrollment letter",
        "Fill in student ID and institution name",
        "Share your wallet address with admin",
        "Wait for admin approval (usually within 24 hours)",
      ],
    },
    {
      label: "Apply for a Loan",
      icon: <LocalAtmIcon />,
      description:
        "Once verified, you can apply for loans up to KSh 60,000 at 5% fixed interest.",
      details: [
        "Navigate to Dashboard or Borrow page",
        "Click 'Apply for Loan' button",
        "Enter the amount you need (max KSh 60,000)",
        "Specify purpose (e.g., school fees, books)",
        "Confirm the transaction in your wallet",
        "Loan funds are instantly transferred!",
      ],
    },
    {
      label: "Repay Your Loan",
      icon: <CheckCircleIcon />,
      description:
        "Repay your loan within 120 days plus a 20-day grace period. Track progress on your dashboard.",
      details: [
        "Make sure you have enough tokens in your wallet",
        "Go to your Dashboard to see active loan",
        "Click 'Step 1: Approve Tokens' (one-time)",
        "Then click 'Repay Now' button",
        "Full repayment is made in one transaction",
        "Build your credit history on-chain!",
      ],
    },
  ];

  const lenderSteps = [
    {
      label: "Connect & Deposit",
      icon: <AccountBalanceWalletIcon />,
      description:
        "Connect your wallet and deposit lending tokens to the pool to start earning interest.",
    },
    {
      label: "Earn 5% Interest",
      icon: <TrendingUpIcon />,
      description:
        "Your deposited funds are used for student loans and earn you a fixed 5% return.",
    },
    {
      label: "Withdraw Anytime",
      icon: <LocalAtmIcon />,
      description:
        "Withdraw your principal plus interest whenever you want (subject to liquidity).",
    },
  ];

  const features = [
    {
      icon: <SecurityIcon />,
      title: "Blockchain Secured",
      description:
        "All transactions are recorded on the Ethereum blockchain, ensuring transparency and immutability.",
      gradient: "",
    },
    {
      icon: <TrendingUpIcon />,
      title: "Fixed 5% Interest",
      description:
        "Simple, transparent pricing. No hidden fees, no variable rates. Just a straightforward 5% annual interest.",
      gradient: "",
    },
    {
      icon: <AccessTimeIcon />,
      title: "Flexible Terms",
      description:
        "120-day loan term with an additional 20-day grace period. Repay early without penalties.",
      gradient: "",
    },
    {
      icon: <SchoolIcon />,
      title: "Student-Focused",
      description:
        "Designed specifically for Kenyan students. No collateral required, just student verification.",
      gradient: "",
    },
  ];

  const faqs = [
    {
      question: "What is MicroLend?",
      answer:
        "MicroLend is a decentralized lending platform built on the Ethereum blockchain, specifically designed to provide affordable micro-loans to verified students in Kenya. The platform connects lenders with students who need financial support for education-related expenses.",
    },
    {
      question: "How does the verification process work?",
      answer:
        "Students submit their student ID and institution details through the platform. The information is stored locally in your browser, and you share your wallet address with our admin team. Once verified by the admin on-chain, you can immediately start borrowing. This verification is permanent and only needs to be done once.",
    },
    {
      question: "What can I use the loan for?",
      answer:
        "Loans can be used for any education-related expenses including tuition fees, books, accommodation, living expenses, or any other student needs. We trust verified students to use funds responsibly.",
    },
    {
      question: "How much can I borrow?",
      answer:
        "Verified students can borrow up to KSh 60,000 (approximately $500) per loan. You can only have one active loan at a time. Once you fully repay a loan, you can apply for another one.",
    },
    {
      question: "What are the interest rates and fees?",
      answer:
        "We charge a simple 5% fixed interest rate on the principal amount. There are no hidden fees, no origination fees, and no prepayment penalties. If you borrow KSh 10,000, you'll repay exactly KSh 10,500.",
    },
    {
      question: "What happens if I can't repay on time?",
      answer:
        "You have 120 days to repay your loan, plus an additional 20-day grace period (total 140 days). While we don't currently have late fees, your loan will be marked as overdue on-chain. We encourage students to communicate early if they're facing difficulties.",
    },
    {
      question: "Is my data safe?",
      answer:
        "Your verification documents are stored locally in your browser and are never sent to a centralized server. Only your wallet address and verification status are recorded on the blockchain. The smart contract code is open source and auditable.",
    },
    {
      question: "How do I get test tokens on Sepolia?",
      answer:
        "For demo purposes on Sepolia testnet: 1) Get Sepolia ETH from faucets like sepoliafaucet.com, 2) Contact our admin to receive test USDC tokens for borrowing/lending demonstrations.",
    },
    {
      question: "Can I be both a lender and a borrower?",
      answer:
        "Yes! You can deposit funds to earn interest as a lender. However, to borrow, you must be a verified student. These actions can be done from the same wallet address.",
    },
    {
      question: "What blockchain is this built on?",
      answer:
        "MicroLend is built on Ethereum and currently deployed on the Sepolia testnet for demonstration. The smart contracts use OpenZeppelin's security standards and are written in Solidity 0.8.20.",
    },
  ];

  const C = {
    cream: "#F6EFE2",
    card: "#FBF7EF",
    black: "#1C1A17",
    orange: "#C2551F",
    muted: "rgba(28,26,23,0.65)",
    border: "rgba(28,26,23,0.15)",
  };
  const display = '"Fraunces", Georgia, serif';
  const sans = '"Space Grotesk", system-ui, sans-serif';
  const eyebrow = {
    fontFamily: sans,
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: C.cream, color: C.black, fontFamily: sans, pt: { xs: 6, md: 10 }, pb: 10 }}>
      <Container maxWidth="lg">
        {/* Hero */}
        <Box sx={{ mb: { xs: 8, md: 12 }, display: "grid", gap: 4, gridTemplateColumns: { md: "1.4fr 1fr" }, alignItems: "end" }}>
          <Box>
            <Box sx={{ ...eyebrow, display: "inline-flex", alignItems: "center", gap: 1, border: `1px solid ${C.border}`, borderRadius: 999, px: 1.5, py: 0.5, color: C.muted }}>
              <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: C.orange }} /> The guide
            </Box>
            <Typography component="h1" sx={{ mt: 3, fontFamily: display, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.02em", fontSize: { xs: "3rem", md: "5rem" } }}>
              How it <Box component="em" sx={{ fontWeight: 400, color: C.orange }}>works</Box>.
            </Typography>
            <Typography sx={{ mt: 3, maxWidth: 480, fontFamily: sans, fontSize: "1.15rem", color: C.muted }}>
              Simple, transparent, and secure micro-lending for students. Get started in just a few steps.
            </Typography>
          </Box>
          <Box sx={{ bgcolor: C.black, color: C.cream, borderRadius: 4, p: 4 }}>
            <Typography sx={{ ...eyebrow, opacity: 0.7 }}>From wallet to loan</Typography>
            <Typography sx={{ fontFamily: display, fontWeight: 800, fontSize: "5rem", lineHeight: 1, color: C.orange }}>4</Typography>
            <Typography sx={{ fontFamily: sans, opacity: 0.8 }}>steps · one-time verification</Typography>
          </Box>
        </Box>

        {/* For Students */}
        <Box mb={12}>
          <Box display="flex" alignItems="center" gap={2} mb={4}>
            <Avatar sx={{ bgcolor: C.orange, width: 52, height: 52 }}><SchoolIcon /></Avatar>
            <Box>
              <Typography sx={{ ...eyebrow, color: C.muted }}>Borrow</Typography>
              <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: "2rem", lineHeight: 1.1 }}>For students</Typography>
            </Box>
          </Box>
          <Grid container spacing={3}>
            {studentSteps.map((step, index) => (
              <GridItem xs={12} md={6} key={index}>
                <Card elevation={0} sx={{ height: "100%", bgcolor: C.card, border: `1px solid ${C.border}`, borderRadius: 4, transition: "transform .2s, border-color .2s", "&:hover": { transform: "translateY(-4px)", borderColor: C.orange } }}>
                  <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                      <Avatar sx={{ bgcolor: C.black, color: C.cream, width: 44, height: 44 }}>{step.icon}</Avatar>
                      <Typography sx={{ fontFamily: display, fontWeight: 800, fontSize: "2.5rem", color: C.orange, lineHeight: 1 }}>
                        {String(index + 1).padStart(2, "0")}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.5rem", mb: 1 }}>{step.label}</Typography>
                    <Typography sx={{ fontFamily: sans, color: C.muted, mb: 3, whiteSpace: "pre-line" }}>{step.description}</Typography>
                    <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", borderTop: `1px dashed ${C.border}`, pt: 2 }}>
                      {step.details.map((detail, i) => (
                        <Box component="li" key={i} sx={{ display: "flex", gap: 1.5, py: 0.75, fontFamily: sans, fontSize: 14 }}>
                          <Box component="span" sx={{ color: C.orange, fontWeight: 700 }}>→</Box>
                          {detail}
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </GridItem>
            ))}
          </Grid>
        </Box>

        {/* For Lenders */}
        <Box mb={12} sx={{ bgcolor: C.black, color: C.cream, borderRadius: 5, p: { xs: 4, md: 6 } }}>
          <Box display="flex" alignItems="center" gap={2} mb={4}>
            <Avatar sx={{ bgcolor: C.orange, width: 52, height: 52 }}><AccountBalanceIcon /></Avatar>
            <Box>
              <Typography sx={{ ...eyebrow, opacity: 0.7 }}>Lend</Typography>
              <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: "2rem", lineHeight: 1.1 }}>For lenders</Typography>
            </Box>
          </Box>
          <Grid container spacing={3}>
            {lenderSteps.map((step, index) => (
              <GridItem xs={12} md={4} key={index}>
                <Box sx={{ height: "100%", border: "1px solid rgba(246,239,226,0.15)", borderRadius: 4, p: 3 }}>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                    <Box sx={{ color: C.orange }}>{step.icon}</Box>
                    <Typography sx={{ fontFamily: display, fontWeight: 800, fontSize: "1.75rem", color: C.orange }}>{String(index + 1).padStart(2, "0")}</Typography>
                  </Box>
                  <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.35rem", mb: 1 }}>{step.label}</Typography>
                  <Typography sx={{ fontFamily: sans, opacity: 0.75, fontSize: 15 }}>{step.description}</Typography>
                </Box>
              </GridItem>
            ))}
          </Grid>
        </Box>

        {/* Key Features */}
        <Box mb={12}>
          <Typography sx={{ ...eyebrow, color: C.muted }}>Why MicroLend</Typography>
          <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: { xs: "2rem", md: "2.75rem" }, mb: 4 }}>Built for students, kept simple.</Typography>
          <Grid container spacing={3}>
            {features.map((feature, index) => {
              const hi = index === 1;
              return (
                <GridItem xs={12} sm={6} md={3} key={index}>
                  <Box sx={{ height: "100%", borderRadius: 4, p: 3, bgcolor: hi ? C.orange : C.card, color: hi ? C.cream : C.black, border: `1px solid ${hi ? C.orange : C.border}`, transition: "transform .2s", "&:hover": { transform: "translateY(-4px)" } }}>
                    <Avatar sx={{ bgcolor: hi ? C.cream : C.black, color: hi ? C.orange : C.cream, mb: 3 }}>{feature.icon}</Avatar>
                    <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.25rem", mb: 1 }}>{feature.title}</Typography>
                    <Typography sx={{ fontFamily: sans, fontSize: 14, opacity: hi ? 0.9 : 1, color: hi ? "inherit" : C.muted }}>{feature.description}</Typography>
                  </Box>
                </GridItem>
              );
            })}
          </Grid>
        </Box>

        {/* FAQ */}
        <Box mb={12} sx={{ display: "grid", gap: 4, gridTemplateColumns: { md: "1fr 2fr" } }}>
          <Box>
            <Typography sx={{ ...eyebrow, color: C.muted }}>Questions</Typography>
            <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: { xs: "2rem", md: "2.75rem" }, lineHeight: 1.05 }}>
              Frequently <Box component="em" sx={{ fontWeight: 400, color: C.orange }}>asked</Box>.
            </Typography>
          </Box>
          <Box>
            {faqs.map((faq, index) => (
              <Accordion key={index} disableGutters elevation={0} sx={{ bgcolor: "transparent", color: C.black, borderBottom: `1px solid ${C.border}`, "&:before": { display: "none" }, "&.Mui-expanded .faq-q": { color: C.orange } }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: C.orange }} />} sx={{ px: 0, py: 1 }}>
                  <Typography className="faq-q" sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.15rem", transition: "color .2s" }}>{faq.question}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0, pt: 0, pb: 3 }}>
                  <Typography sx={{ fontFamily: sans, color: C.muted, lineHeight: 1.7 }}>{faq.answer}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>

        {/* CTA */}
        <Paper elevation={0} sx={{ bgcolor: C.orange, color: C.cream, borderRadius: 5, p: { xs: 4, md: 8 }, textAlign: "center" }}>
          <Typography sx={{ fontFamily: display, fontWeight: 800, fontSize: { xs: "2.25rem", md: "3.5rem" }, lineHeight: 1 }}>Ready to get started?</Typography>
          <Typography sx={{ fontFamily: sans, mt: 2, mb: 4, opacity: 0.9, fontSize: "1.1rem" }}>
            Connect your wallet and join students already building their on-chain credit.
          </Typography>
          <Box display="flex" gap={1.5} justifyContent="center" flexWrap="wrap">
            {["100% Secure", "Instant Approval", "5% Fixed Rate"].map((l) => (
              <Chip key={l} label={l} sx={{ bgcolor: C.black, color: C.cream, fontFamily: sans, fontWeight: 500, px: 1, py: 2.5, borderRadius: 999 }} />
            ))}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}