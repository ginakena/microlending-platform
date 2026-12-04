import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Avatar,
  Chip,
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import SpeedIcon from "@mui/icons-material/Speed";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import WarningIcon from "@mui/icons-material/Warning";
import SchoolIcon from "@mui/icons-material/School";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { useState, useEffect } from "react";
import { parseUnits } from "viem";
import { sepolia } from "wagmi/chains";
import VerificationDialog from "../components/verificationDialog";
import { ConnectButton } from "@rainbow-me/rainbowkit";

const GridItem = Grid as React.ElementType;

const CONTRACT_ADDRESS =
  "0x6A2c4F0A5faAe8594aa127861A14ebCd441906Cd" as `0x${string}`;
const DECIMALS = 2;
const MAX_LOAN_DISPLAY = 60000;

const ABI = [
  {
    name: "verifiedStudents",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "", type: "address" }],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    name: "getLoanDetails",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "borrower", type: "address" }],
    outputs: [
      {
        name: "",
        type: "tuple",
        components: [
          { name: "principal", type: "uint256" },
          { name: "startTime", type: "uint256" },
          { name: "repayAmount", type: "uint256" },
          { name: "active", type: "bool" },
          { name: "repaid", type: "bool" },
        ],
      },
    ],
  },
  {
    name: "borrow",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "amount", type: "uint256" }],
    outputs: [],
  },
] as const;

const C = {
  cream: "#F6EFE2",
  card: "#FBF7EF",
  black: "#1C1A17",
  orange: "#C2551F",
  danger: "#A32A1F",
  muted: "rgba(28,26,23,0.65)",
  border: "rgba(28,26,23,0.15)",
  onBlack: "rgba(246,239,226,0.7)",
  onBlackBorder: "rgba(246,239,226,0.15)",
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

const noticeSx = (accent: string) => ({
  mb: 3,
  maxWidth: 720,
  mx: "auto",
  borderRadius: 3,
  bgcolor: C.card,
  color: C.black,
  border: `1px solid ${C.border}`,
  borderLeft: `4px solid ${accent}`,
  alignItems: "center" as const,
  "& .MuiAlert-icon": { color: accent },
});

export default function Borrow() {
  const { address, isConnected, chain } = useAccount();
  const [borrowAmount, setBorrowAmount] = useState("");
  const [purpose, setPurpose] = useState("");
  const [verificationOpen, setVerificationOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  // Check verification status
  const { data: isVerifiedRaw, refetch: refetchVerified } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "verifiedStudents",
    args: [address!],
    query: { enabled: isConnected && !!address && chain?.id === sepolia.id },
  });

  const isVerified = isVerifiedRaw ?? false;

  // Check loan status
  const { data: loanData, refetch: refetchLoan } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "getLoanDetails",
    args: [address!],
    query: { enabled: isConnected && !!address && chain?.id === sepolia.id },
  });

  const userLoan = loanData as
    | {
        principal: bigint;
        startTime: bigint;
        repayAmount: bigint;
        active: boolean;
        repaid: boolean;
      }
    | undefined;

  const hasActiveLoan = userLoan?.active && !userLoan?.repaid;

  // Write contract
  const {
    writeContract,
    data: txHash,
    isPending: isTxPending,
    error: writeError,
    reset: resetWrite,
  } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash: txHash,
    });

  // Handle success
  useEffect(() => {
    if (isConfirmed) {
      refetchLoan();
      refetchVerified();
      setSuccessOpen(true);
      setBorrowAmount("");
      setPurpose("");
      resetWrite();
    }
  }, [isConfirmed]);

  const handleApplyForLoan = () => {
    // First check if wallet is connected
    if (!isConnected) {
      return; // ConnectButton will handle this
    }

    // Check network
    if (chain?.id !== sepolia.id) {
      alert("Please switch to Sepolia network");
      return;
    }

    // Check if verified
    if (!isVerified) {
      setVerificationOpen(true);
      return;
    }

    // Check if already has active loan
    if (hasActiveLoan) {
      alert("You already have an active loan. Please repay it first.");
      return;
    }

    // Validate amount
    if (
      !borrowAmount ||
      isNaN(Number(borrowAmount)) ||
      Number(borrowAmount) <= 0
    ) {
      alert("Please enter a valid amount");
      return;
    }

    if (Number(borrowAmount) > MAX_LOAN_DISPLAY) {
      alert(
        `Maximum loan amount is KSh ${MAX_LOAN_DISPLAY.toLocaleString("en-KE")}`
      );
      return;
    }

    // Submit borrow request
    const raw = parseUnits(borrowAmount, DECIMALS);
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: "borrow",
      args: [raw],
    });
  };

  const isBusy = isTxPending || isConfirming;

  const repayAmount = borrowAmount
    ? Math.round(Number(borrowAmount) * 1.05).toLocaleString("en-KE")
    : "0";

  const dueDate = new Date(
    Date.now() + 140 * 24 * 60 * 60 * 1000
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const fieldSx = {
    "& .MuiOutlinedInput-root": {
      color: C.black,
      bgcolor: C.cream,
      borderRadius: 2,
      "& fieldset": { borderColor: C.border },
      "&:hover fieldset": { borderColor: "rgba(194,85,31,0.5)" },
      "&.Mui-focused fieldset": { borderColor: C.orange, borderWidth: 2 },
    },
    "& .MuiInputLabel-root": { color: C.muted, fontFamily: sans },
    "& .MuiInputLabel-root.Mui-focused": { color: C.orange },
    "& .MuiInputBase-input.Mui-disabled": { color: C.muted, opacity: 0.7 },
    "& .MuiOutlinedInput-notchedOutline": { borderColor: C.border },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: C.cream,
        color: C.black,
        fontFamily: sans,
        pt: { xs: 6, md: 10 },
        pb: 10,
      }}
    >
      <Container maxWidth="lg">
        {/* Hero */}
        <Box
          sx={{
            mb: { xs: 6, md: 8 },
            display: "grid",
            gap: 4,
            gridTemplateColumns: { md: "1.4fr 1fr" },
            alignItems: "end",
          }}
        >
          <Box>
            <Box
              sx={{
                ...eyebrow,
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                border: `1px solid ${C.border}`,
                borderRadius: 999,
                px: 1.5,
                py: 0.5,
                color: C.muted,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: isVerified ? C.orange : C.muted,
                }}
              />
              {isVerified ? "Verified student" : "Not verified"}
            </Box>
            <Typography
              component="h1"
              sx={{
                mt: 3,
                fontFamily: display,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                fontSize: { xs: "3rem", md: "5rem" },
              }}
            >
              Apply for a{" "}
              <Box component="em" sx={{ fontWeight: 400, color: C.orange }}>
                loan
              </Box>
              .
            </Typography>
            <Typography
              sx={{
                mt: 3,
                maxWidth: 480,
                fontFamily: sans,
                fontSize: "1.15rem",
                color: C.muted,
              }}
            >
              Fast, low-interest loans for school fees, books, and living
              expenses.
            </Typography>

            {/* Status chips */}
            <Box
              display="flex"
              justifyContent={{ xs: "flex-start", md: "flex-start" }}
              gap={1.5}
              flexWrap="wrap"
              mt={4}
            >
              {isConnected ? (
                <>
                  <Chip
                    icon={
                      isVerified ? (
                        <VerifiedUserIcon sx={{ fontSize: 18 }} />
                      ) : (
                        <WarningIcon sx={{ fontSize: 18 }} />
                      )
                    }
                    label={isVerified ? "Verified student" : "Not verified"}
                    sx={{
                      ...eyebrow,
                      height: "auto",
                      py: 2.5,
                      px: 1,
                      borderRadius: 999,
                      fontWeight: 600,
                      bgcolor: isVerified ? C.black : "transparent",
                      color: isVerified ? C.cream : C.orange,
                      border: `1px solid ${isVerified ? C.black : C.orange}`,
                      "& .MuiChip-icon": {
                        color: isVerified ? C.orange : C.orange,
                      },
                    }}
                  />
                  <Chip
                    label={`${address?.slice(0, 6)}…${address?.slice(-4)}`}
                    sx={{
                      fontFamily: sans,
                      height: "auto",
                      py: 2.5,
                      px: 1,
                      borderRadius: 999,
                      bgcolor: "transparent",
                      color: C.muted,
                      border: `1px solid ${C.border}`,
                    }}
                  />
                </>
              ) : (
                <ConnectButton />
              )}
            </Box>
          </Box>

          <Box sx={{ bgcolor: C.black, color: C.cream, borderRadius: 4, p: 4 }}>
            <Typography sx={{ ...eyebrow, opacity: 0.7 }}>
              Maximum loan
            </Typography>
            <Typography
              sx={{
                fontFamily: display,
                fontWeight: 800,
                fontSize: { xs: "2.75rem", md: "3.5rem" },
                lineHeight: 1,
                color: C.orange,
              }}
            >
              KSh 60,000
            </Typography>
            <Typography sx={{ fontFamily: sans, mt: 1, opacity: 0.8 }}>
              5% fixed · 120 days + 20-day grace
            </Typography>
          </Box>
        </Box>

        {/* Network warning */}
        {isConnected && chain?.id !== sepolia.id && (
          <Alert severity="warning" sx={noticeSx(C.orange)}>
            Please switch to Sepolia network in your wallet
          </Alert>
        )}

        {/* Verification warning */}
        {isConnected && !isVerified && chain?.id === sepolia.id && (
          <Alert severity="warning" sx={noticeSx(C.orange)}>
            <Typography
              sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.1rem" }}
              gutterBottom
            >
              Verification required
            </Typography>
            <Typography sx={{ fontFamily: sans, color: C.muted, mb: 2 }}>
              You need to be verified as a student before applying for a loan.
            </Typography>
            <Button
              size="small"
              onClick={() => setVerificationOpen(true)}
              sx={{
                bgcolor: C.orange,
                color: C.cream,
                fontFamily: sans,
                fontWeight: 600,
                textTransform: "none",
                borderRadius: 999,
                px: 2,
                "&:hover": { bgcolor: C.black },
              }}
            >
              Request verification
            </Button>
          </Alert>
        )}

        {/* Active loan warning */}
        {hasActiveLoan && (
          <Alert severity="info" sx={noticeSx(C.black)}>
            You already have an active loan. Please repay it before applying for
            a new one.
          </Alert>
        )}

        {/* Error display */}
        {writeError && (
          <Alert severity="error" sx={noticeSx(C.danger)}>
            Transaction failed: {(writeError as Error).message?.split("\n")[0]}
          </Alert>
        )}

        <Grid container spacing={4} justifyContent="center">
          {/* Loan application form */}
          <GridItem xs={12} md={8}>
            <Card
              elevation={0}
              sx={{
                bgcolor: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 4,
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                <Box display="flex" alignItems="center" gap={2} mb={4}>
                  <Avatar
                    sx={{ bgcolor: C.black, color: C.orange, width: 56, height: 56 }}
                  >
                    <SchoolIcon sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Typography
                    sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.75rem" }}
                  >
                    Loan application
                  </Typography>
                </Box>

                <Grid container spacing={3}>
                  <GridItem xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Amount needed (KSh)"
                      type="number"
                      variant="outlined"
                      placeholder="e.g. 15000"
                      value={borrowAmount}
                      onChange={(e) => setBorrowAmount(e.target.value)}
                      inputProps={{ min: 0, max: MAX_LOAN_DISPLAY, step: "1" }}
                      disabled={
                        isBusy || !isConnected || !isVerified || hasActiveLoan
                      }
                      sx={fieldSx}
                    />
                  </GridItem>
                  <GridItem xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Purpose"
                      variant="outlined"
                      placeholder="e.g. School fees, books"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      disabled={
                        isBusy || !isConnected || !isVerified || hasActiveLoan
                      }
                      sx={fieldSx}
                    />
                  </GridItem>
                  <GridItem xs={12}>
                    <TextField
                      fullWidth
                      label="Repayment period"
                      variant="outlined"
                      value="120 days + 20-day grace period (Fixed)"
                      disabled
                      sx={fieldSx}
                    />
                  </GridItem>
                </Grid>

                {borrowAmount && Number(borrowAmount) > 0 && (
                  <Box
                    sx={{
                      mt: 4,
                      p: 3,
                      borderRadius: 3,
                      bgcolor: C.cream,
                      border: `1px dashed ${C.border}`,
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1.5} mb={2}>
                      <LocalAtmIcon sx={{ color: C.orange }} />
                      <Typography
                        sx={{
                          ...eyebrow,
                          color: C.muted,
                          fontWeight: 600,
                        }}
                      >
                        Loan summary
                      </Typography>
                    </Box>
                    {[
                      ["Borrow", `KSh ${Number(borrowAmount).toLocaleString("en-KE")}`],
                      [
                        "Interest (5%)",
                        `KSh ${Math.round(Number(borrowAmount) * 0.05).toLocaleString("en-KE")}`,
                      ],
                      ["Total repayment", `KSh ${repayAmount}`],
                      ["Due by", dueDate],
                    ].map(([label, value], i) => (
                      <Box
                        key={label}
                        display="flex"
                        justifyContent="space-between"
                        alignItems="baseline"
                        sx={{
                          py: 1,
                          borderTop: i ? `1px solid ${C.border}` : "none",
                        }}
                      >
                        <Typography sx={{ fontFamily: sans, color: C.muted }}>
                          {label}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: display,
                            fontWeight: i === 2 ? 800 : 600,
                            fontSize: i === 2 ? "1.35rem" : "1.05rem",
                            color: i === 2 ? C.orange : C.black,
                          }}
                        >
                          {value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}

                <Box mt={5}>
                  <Button
                    size="large"
                    fullWidth
                    onClick={handleApplyForLoan}
                    disabled={
                      isBusy ||
                      !isConnected ||
                      hasActiveLoan ||
                      chain?.id !== sepolia.id
                    }
                    sx={{
                      py: 2.25,
                      borderRadius: 999,
                      fontFamily: display,
                      fontWeight: 600,
                      fontSize: "1.2rem",
                      textTransform: "none",
                      bgcolor: C.orange,
                      color: C.cream,
                      transition: "background-color .2s, transform .2s",
                      "&:hover": { bgcolor: C.black, transform: "translateY(-2px)" },
                      "&:disabled": {
                        bgcolor: "rgba(28,26,23,0.08)",
                        color: "rgba(28,26,23,0.35)",
                      },
                    }}
                  >
                    {isBusy
                      ? isConfirming
                        ? "Confirming…"
                        : "Processing…"
                      : !isConnected
                        ? "Connect wallet first"
                        : !isVerified
                          ? "Request verification first"
                          : hasActiveLoan
                            ? "Active loan exists"
                            : "Apply for loan"}
                  </Button>
                  <Typography
                    sx={{
                      fontFamily: sans,
                      color: C.muted,
                      mt: 2,
                      textAlign: "center",
                    }}
                  >
                    5% fixed interest · 120 days + 20-day grace period
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </GridItem>

          {/* Requirements */}
          <GridItem xs={12} md={4}>
            <Card
              elevation={0}
              sx={{
                bgcolor: C.black,
                color: C.cream,
                borderRadius: 4,
                height: "100%",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  sx={{
                    fontFamily: display,
                    fontWeight: 600,
                    fontSize: "1.4rem",
                    mb: 3,
                  }}
                >
                  Loan requirements
                </Typography>
                <List sx={{ p: 0 }}>
                  <ListItem sx={{ px: 0, alignItems: "flex-start" }}>
                    <ListItemIcon sx={{ minWidth: 48 }}>
                      <Avatar
                        sx={{
                          bgcolor: isVerified
                            ? C.orange
                            : "rgba(246,239,226,0.08)",
                          color: isVerified ? C.cream : C.onBlack,
                          width: 40,
                          height: 40,
                        }}
                      >
                        {isVerified ? <VerifiedUserIcon /> : <WarningIcon />}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography
                          sx={{ fontFamily: sans, fontWeight: 600, color: C.cream }}
                        >
                          Verified student account
                        </Typography>
                      }
                      secondary={
                        <Typography
                          sx={{
                            fontFamily: sans,
                            color: isVerified ? C.orange : C.onBlack,
                            fontWeight: 500,
                          }}
                        >
                          {isVerified ? "Verified" : "Not verified"}
                        </Typography>
                      }
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0, alignItems: "flex-start" }}>
                    <ListItemIcon sx={{ minWidth: 48 }}>
                      <Avatar
                        sx={{
                          bgcolor:
                            isConnected && chain?.id === sepolia.id
                              ? C.orange
                              : "rgba(246,239,226,0.08)",
                          color:
                            isConnected && chain?.id === sepolia.id
                              ? C.cream
                              : C.onBlack,
                          width: 40,
                          height: 40,
                        }}
                      >
                        <SecurityIcon />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography
                          sx={{ fontFamily: sans, fontWeight: 600, color: C.cream }}
                        >
                          Wallet on Sepolia
                        </Typography>
                      }
                      secondary={
                        <Typography
                          sx={{
                            fontFamily: sans,
                            color:
                              isConnected && chain?.id === sepolia.id
                                ? C.orange
                                : C.onBlack,
                            fontWeight: 500,
                          }}
                        >
                          {isConnected && chain?.id === sepolia.id
                            ? "Connected"
                            : "Not connected"}
                        </Typography>
                      }
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0, alignItems: "flex-start" }}>
                    <ListItemIcon sx={{ minWidth: 48 }}>
                      <Avatar
                        sx={{
                          bgcolor: "rgba(246,239,226,0.08)",
                          color: C.orange,
                          width: 40,
                          height: 40,
                        }}
                      >
                        <SpeedIcon />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography
                          sx={{ fontFamily: sans, fontWeight: 600, color: C.cream }}
                        >
                          No collateral needed
                        </Typography>
                      }
                      secondary={
                        <Typography
                          sx={{
                            fontFamily: sans,
                            color: C.onBlack,
                            fontWeight: 500,
                          }}
                        >
                          Just verification
                        </Typography>
                      }
                    />
                  </ListItem>
                </List>

                {isConnected && !isVerified && (
                  <Box mt={3}>
                    <Button
                      fullWidth
                      onClick={() => setVerificationOpen(true)}
                      sx={{
                        py: 1.5,
                        borderRadius: 999,
                        bgcolor: C.orange,
                        color: C.cream,
                        fontFamily: sans,
                        fontWeight: 600,
                        textTransform: "none",
                        "&:hover": { bgcolor: C.cream, color: C.black },
                      }}
                    >
                      Request verification
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </GridItem>
        </Grid>

        {/* Quick facts */}
        <Paper
          elevation={0}
          sx={{
            mt: 6,
            p: { xs: 3, md: 4 },
            bgcolor: C.orange,
            color: C.cream,
            borderRadius: 4,
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <GridItem xs={12} md={8}>
              <Typography
                sx={{
                  fontFamily: display,
                  fontWeight: 600,
                  fontSize: "1.4rem",
                  mb: 1,
                }}
              >
                Quick facts
              </Typography>
              <Typography sx={{ fontFamily: sans, opacity: 0.9, lineHeight: 1.7 }}>
                Maximum loan KSh {MAX_LOAN_DISPLAY.toLocaleString("en-KE")} ·
                fixed 5% interest · 120-day term with 20-day grace · instant
                disbursement · no prepayment penalties
              </Typography>
            </GridItem>
            <GridItem xs={12} md={4} textAlign={{ xs: "left", md: "right" }}>
              <Chip
                icon={<CheckCircleIcon sx={{ fontSize: 18 }} />}
                label="Blockchain secured"
                sx={{
                  ...eyebrow,
                  height: "auto",
                  py: 2.5,
                  px: 1,
                  borderRadius: 999,
                  fontWeight: 600,
                  bgcolor: C.black,
                  color: C.cream,
                  "& .MuiChip-icon": { color: C.orange },
                }}
              />
            </GridItem>
          </Grid>
        </Paper>
      </Container>

      {/* Verification dialog */}
      <VerificationDialog
        open={verificationOpen}
        onClose={() => setVerificationOpen(false)}
        walletAddress={address ?? ""}
        isVerified={isVerified}
      />

      {/* Success dialog */}
      <Dialog
        open={successOpen}
        onClose={() => setSuccessOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: C.card,
            color: C.black,
            borderRadius: 4,
            border: `1px solid ${C.border}`,
            fontFamily: sans,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontFamily: display,
            fontWeight: 800,
            fontSize: "1.75rem",
            pt: 3,
          }}
        >
          Loan <Box component="em" sx={{ fontWeight: 400, color: C.orange }}>approved</Box>!
        </DialogTitle>
        <DialogContent>
          <Alert
            severity="success"
            sx={{
              mb: 2,
              borderRadius: 3,
              bgcolor: C.cream,
              color: C.black,
              border: `1px solid ${C.border}`,
              borderLeft: `4px solid ${C.orange}`,
              "& .MuiAlert-icon": { color: C.orange },
            }}
          >
            Your loan has been successfully disbursed to your wallet!
          </Alert>
          <Typography
            sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.15rem" }}
          >
            What&rsquo;s next?
          </Typography>
          <Box
            component="ul"
            sx={{
              fontFamily: sans,
              color: C.muted,
              pl: 2,
              mt: 1,
              lineHeight: 1.8,
              "& li::marker": { color: C.orange },
            }}
          >
            <li>
              Your loan of KSh{" "}
              {borrowAmount
                ? Number(borrowAmount).toLocaleString("en-KE")
                : "0"}{" "}
              has been transferred
            </li>
            <li>
              Remember to repay KSh {repayAmount} by {dueDate}
            </li>
            <li>Check your dashboard to track repayment progress</li>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setSuccessOpen(false)}
            sx={{
              bgcolor: C.black,
              color: C.cream,
              fontFamily: sans,
              fontWeight: 600,
              textTransform: "none",
              borderRadius: 999,
              px: 3,
              "&:hover": { bgcolor: C.orange },
            }}
          >
            Got it!
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}