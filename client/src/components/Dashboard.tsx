import {
  Container,
  Box,
  Typography,
  Button,
  Chip,
  LinearProgress,
  Skeleton,
  Alert,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
} from "@mui/material";
// import { useTheme } from "@mui/material/styles";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import WarningIcon from "@mui/icons-material/Warning";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { formatUnits, parseUnits } from "viem";
import { useState, useEffect } from "react";
import { maxUint256 } from "viem";
import { sepolia } from "wagmi/chains";
import VerificationDialog from "../components/verificationDialog";


// Constants
const CONTRACT_ADDRESS =
  "0x6A2c4F0A5faAe8594aa127861A14ebCd441906Cd" as `0x${string}`;
const TOKEN_ADDRESS =
  "0x91E4eBe667fac488efE1eEd352314f127794835D" as `0x${string}`;

const DECIMALS = 2;
const MAX_LOAN_DISPLAY = 60000;

// ABIs
const ABI = [
  {
    name: "totalDeposited",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }],
  },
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
    name: "isOverdue",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "borrower", type: "address" }],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    name: "deposit",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "amount", type: "uint256" }],
    outputs: [],
  },
  {
    name: "borrow",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "amount", type: "uint256" }],
    outputs: [],
  },
  {
    name: "repay",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
] as const;

const ERC20_ABI = [
  {
    name: "approve",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    name: "allowance",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "owner", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
] as const;

export default function Dashboard() {
  // const theme = useTheme();
  const { address, isConnected, chain } = useAccount();

  // State
  const [depositOpen, setDepositOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [borrowOpen, setBorrowOpen] = useState(false);
  const [borrowAmount, setBorrowAmount] = useState("");
  const [verificationOpen, setVerificationOpen] = useState(false);

  const [toast, setToast] = useState<{
    open: boolean;
    msg: string;
    severity: "success" | "error";
  }>({
    open: false,
    msg: "",
    severity: "success",
  });

  const showToast = (msg: string, severity: "success" | "error" = "success") =>
    setToast({ open: true, msg, severity });

  // Contract Reads
  const {
    data: totalRaw,
    isLoading: isLoadingPool,    
    refetch: refetchPool,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "totalDeposited",
    query: { enabled: isConnected && chain?.id === sepolia.id },
  });

  const totalFormatted =
    totalRaw !== undefined
      ? Number(formatUnits(totalRaw, DECIMALS)).toLocaleString("en-KE")
      : "0";

  const {
    data: isVerifiedRaw,
    isLoading: isLoadingVerified,
    refetch: refetchVerified,
  } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "verifiedStudents",
    args: [address!],
    query: { enabled: isConnected && !!address && chain?.id === sepolia.id },
  });

  const isVerified = isVerifiedRaw ?? false;

  const {
    data: loanData,
    isLoading: isLoadingLoan,
    refetch: refetchLoan,
  } = useReadContract({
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

  const { data: isOverdue } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "isOverdue",
    args: [address!],
    query: {
      enabled:
        isConnected && !!address && chain?.id === sepolia.id && hasActiveLoan,
    },
  });

  const { data: tokenBalanceRaw, refetch: refetchBalance } = useReadContract({
    address: TOKEN_ADDRESS,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: [address!],
    query: { enabled: isConnected && !!address && chain?.id === sepolia.id },
  });

  const formattedBalance = tokenBalanceRaw
    ? Number(formatUnits(tokenBalanceRaw, DECIMALS)).toLocaleString("en-KE")
    : "0";

  const { data: depositAllowance, refetch: refetchDepositAllowance } =
    useReadContract({
      address: TOKEN_ADDRESS,
      abi: ERC20_ABI,
      functionName: "allowance",
      args: [address!, CONTRACT_ADDRESS],
      query: {
        enabled:
          isConnected && !!address && depositOpen && chain?.id === sepolia.id,
      },
    });

  const { data: repayAllowance, refetch: refetchRepayAllowance } =
    useReadContract({
      address: TOKEN_ADDRESS,
      abi: ERC20_ABI,
      functionName: "allowance",
      args: [address!, CONTRACT_ADDRESS],
      query: {
        enabled:
          isConnected && !!address && hasActiveLoan && chain?.id === sepolia.id,
      },
    });

  // Writes
  const {
    writeContract,
    data: txHash,
    isPending: isTxPending,
    error: writeError,
    reset: resetWrite,
  } = useWriteContract();

  const [pendingAction, setPendingAction] = useState<
    "deposit" | "borrow" | "repay" | "approve_deposit" | "approve_repay" | null
  >(null);

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash: txHash,
    });

  useEffect(() => {
    if (isConfirmed) {
      refetchPool();
      refetchLoan();
      refetchVerified();
      refetchBalance();

      const msgs: Record<string, string> = {
        deposit: "Deposit confirmed!",
        borrow: "Loan disbursed!",
        repay: "Loan repaid successfully!",
        approve_deposit: "Approval confirmed! Now deposit.",
        approve_repay: "Approval confirmed! Now repay.",
      };
      showToast(msgs[pendingAction ?? ""] ?? "Transaction confirmed!");

      if (pendingAction === "approve_deposit") {
        refetchDepositAllowance();
      }
      if (pendingAction === "approve_repay") {
        refetchRepayAllowance();
      }

      if (!pendingAction?.startsWith("approve_")) {
        setDepositAmount("");
        setBorrowAmount("");
        setDepositOpen(false);
        setBorrowOpen(false);
      }

      setPendingAction(null);
      resetWrite();
    }
  }, [isConfirmed]);

  useEffect(() => {
    if (writeError) {
      const msg =
        (writeError as Error).message?.split("\n")[0] ?? "Transaction failed";
      showToast(msg, "error");
      setPendingAction(null);
    }
  }, [writeError]);

  // Handlers
  const handleApproveDeposit = () => {
    setPendingAction("approve_deposit");
    writeContract({
      address: TOKEN_ADDRESS,
      abi: ERC20_ABI,
      functionName: "approve",
      args: [CONTRACT_ADDRESS, maxUint256],
    });
  };

  const handleApproveRepay = () => {
    setPendingAction("approve_repay");
    writeContract({
      address: TOKEN_ADDRESS,
      abi: ERC20_ABI,
      functionName: "approve",
      args: [CONTRACT_ADDRESS, maxUint256],
    });
  };

  const handleDeposit = () => {
    if (
      !depositAmount ||
      isNaN(Number(depositAmount)) ||
      Number(depositAmount) <= 0
    ) {
      showToast("Enter a valid amount", "error");
      return;
    }
    const raw = parseUnits(depositAmount, DECIMALS);

    if (!depositAllowance || depositAllowance < raw) {
      showToast("Token approval required first", "error");
      return;
    }

    setPendingAction("deposit");
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: "deposit",
      args: [raw],
    });
  };

  const handleBorrow = () => {
    if (
      !borrowAmount ||
      isNaN(Number(borrowAmount)) ||
      Number(borrowAmount) <= 0
    ) {
      showToast("Enter a valid amount", "error");
      return;
    }
    if (Number(borrowAmount) > MAX_LOAN_DISPLAY) {
      showToast(
        `Max loan is KSh ${MAX_LOAN_DISPLAY.toLocaleString("en-KE")}`,
        "error",
      );
      return;
    }
    const raw = parseUnits(borrowAmount, DECIMALS);
    setPendingAction("borrow");
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: "borrow",
      args: [raw],
    });
  };

  const handleRepay = () => {
    if (!userLoan?.repayAmount) return;

    if (!repayAllowance || repayAllowance < userLoan.repayAmount) {
      showToast("Token approval required first", "error");
      return;
    }

    setPendingAction("repay");
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ABI,
      functionName: "repay",
    });
  };

  // Derived values
  const isBusy = isTxPending || isConfirming;

  const depositAmountRaw = depositAmount
    ? parseUnits(depositAmount, DECIMALS)
    : 0n;
  const needsDepositApproval =
    !depositAllowance || depositAllowance < depositAmountRaw;

  const needsRepayApproval =
    userLoan?.repayAmount && repayAllowance
      ? repayAllowance < userLoan.repayAmount
      : true;

  const loanPrincipal = userLoan
    ? Number(formatUnits(userLoan.principal, DECIMALS))
    : 0;
  const loanRepay = userLoan
    ? Number(formatUnits(userLoan.repayAmount, DECIMALS))
    : 0;

  const dueDateMs = userLoan?.startTime
    ? Number(userLoan.startTime) * 1000 + (120 + 20) * 24 * 60 * 60 * 1000
    : null;

  const dueDateStr = dueDateMs
    ? new Date(dueDateMs).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

  const repaidPercent = hasActiveLoan ? 0 : userLoan?.repaid ? 100 : 0;

  // ---------- Design tokens: cream, black, burnt orange ----------
  const C = {
    cream: "#F6EEDC",
    creamCard: "#FBF6EA",
    ink: "#1C1915",
    orange: "#C4561E",
    orangeDark: "#A84613",
    muted: "#6B6258",
    line: "rgba(28,25,21,0.15)",
  };
  const display = '"Fraunces", Georgia, serif';
  const sans = '"Space Grotesk", system-ui, sans-serif';
  const label = {
    fontFamily: sans,
    fontSize: "0.72rem",
    fontWeight: 500,
    letterSpacing: "0.16em",
    textTransform: "uppercase" as const,
  };
  const wrongNetwork = isConnected && chain?.id !== sepolia.id;

  const inputSx = {
    mt: 1,
    "& .MuiOutlinedInput-root": {
      fontFamily: sans,
      color: C.ink,
      borderRadius: 3,
      backgroundColor: C.creamCard,
      "& fieldset": { borderColor: C.line },
      "&:hover fieldset": { borderColor: C.orange },
      "&.Mui-focused fieldset": { borderColor: C.orange },
    },
    "& .MuiInputLabel-root": { color: C.muted, fontFamily: sans },
    "& .MuiInputLabel-root.Mui-focused": { color: C.orange },
  };
  const dialogPaper = {
    sx: {
      backgroundColor: C.cream,
      color: C.ink,
      borderRadius: 4,
      border: `1px solid ${C.line}`,
      p: 1,
    },
  };
  const primaryBtn = {
    fontFamily: sans,
    textTransform: "none" as const,
    fontWeight: 600,
    borderRadius: 999,
    px: 3,
    backgroundColor: C.orange,
    color: C.cream,
    boxShadow: "none",
    "&:hover": { backgroundColor: C.orangeDark, boxShadow: "none" },
  };
  const bigAction = (bg: string, fg: string) => ({
    flex: 1,
    minHeight: 140,
    p: 3,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
    textAlign: "left",
    textTransform: "none",
    borderRadius: 4,
    backgroundColor: bg,
    color: fg,
    boxShadow: "none",
    transition: "transform .25s ease, filter .25s ease",
    "&:hover": { backgroundColor: bg, filter: "brightness(1.1)", transform: "translateY(-3px)", boxShadow: "none" },
    "&.Mui-disabled": { backgroundColor: C.line, color: C.muted },
  });
  const statCards = [
    { title: "Platform pool", value: `KSh ${totalFormatted}`, note: "Available for loans", loading: isLoadingPool && isConnected, highlight: false },
    { title: "Your balance", value: `KSh ${formattedBalance}`, note: "Token balance", loading: false, highlight: false },
    { title: "Max loan", value: `KSh ${MAX_LOAN_DISPLAY.toLocaleString("en-KE")}`, note: "5% fixed · 120 days", loading: false, highlight: true },
  ];

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: C.cream, color: C.ink, fontFamily: sans }}>
      {/* Header */}
      <Box component="header" sx={{ borderBottom: `1px solid ${C.line}` }}>
        <Container maxWidth="lg" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", py: 2.5 }}>
          <Box display="flex" alignItems="center" gap={1}>
            <Box sx={{ width: 32, height: 32, borderRadius: "50%", display: "grid", placeItems: "center", backgroundColor: C.orange, color: C.cream, fontFamily: display, fontWeight: 700 }}>M</Box>
            <Typography sx={{ fontFamily: display, fontSize: "1.25rem", fontWeight: 600 }}>MicroLend</Typography>
          </Box>
          {isConnected && (
            <Chip
              icon={<AccountBalanceWalletIcon />}
              label={`${address?.slice(0, 6)}…${address?.slice(-4)}`}
              sx={{ fontFamily: sans, fontWeight: 500, px: 1, py: 2.4, borderRadius: 999, backgroundColor: C.ink, color: C.cream, "& .MuiChip-icon": { color: C.orange } }}
            />
          )}
        </Container>
      </Box>

      <Container maxWidth="lg">
        {wrongNetwork && (
          <Alert severity="warning" sx={{ mt: 4, borderRadius: 3, backgroundColor: C.creamCard, border: `1px solid ${C.orange}`, color: C.ink }}>
            Please switch to correct network in your wallet
          </Alert>
        )}

        {/* Hero */}
        <Box sx={{ display: "grid", gap: 5, py: { xs: 7, md: 11 }, gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" }, alignItems: "end" }}>
          <Box>
            {isLoadingVerified && isConnected ? (
              <Skeleton variant="rounded" width={180} height={30} sx={{ borderRadius: 999 }} />
            ) : (
              <Box sx={{ ...label, display: "inline-flex", alignItems: "center", gap: 1, px: 1.5, py: 0.6, borderRadius: 999, border: `1px solid ${C.line}`, color: C.muted }}>
                {isVerified ? <VerifiedUserIcon sx={{ fontSize: 16, color: C.orange }} /> : <WarningIcon sx={{ fontSize: 16 }} />}
                {isVerified ? "Verified student" : "Not verified"}
              </Box>
            )}
            <Typography component="h1" sx={{ mt: 3, fontFamily: display, fontWeight: 800, lineHeight: 0.95, letterSpacing: "-0.02em", fontSize: { xs: "3rem", md: "4.5rem" } }}>
              Loans that move
              <br />
              <Box component="em" sx={{ color: C.orange, fontWeight: 400 }}>students</Box> forward.
            </Typography>
            <Typography sx={{ mt: 3, maxWidth: 440, fontSize: "1.125rem", color: C.muted, fontFamily: sans }}>
              Secure, low-interest loans for Kenyan students — funded by the community, settled on-chain.
            </Typography>
          </Box>
          <Box sx={{ backgroundColor: C.ink, color: C.cream, borderRadius: 4, p: 4 }}>
            <Typography sx={{ ...label, opacity: 0.7 }}>Fixed rate</Typography>
            <Typography sx={{ fontFamily: display, fontWeight: 800, fontSize: "6rem", lineHeight: 1, color: C.orange }}>5%</Typography>
            <Typography sx={{ mt: 1, opacity: 0.8, fontFamily: sans }}>120-day term · No hidden fees</Typography>
          </Box>
        </Box>

        {/* Stats */}
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" } }}>
          {statCards.map((s) => (
            <Box
              key={s.title}
              sx={{
                p: 3,
                borderRadius: 4,
                border: `1px solid ${s.highlight ? C.orange : C.line}`,
                backgroundColor: s.highlight ? C.orange : C.creamCard,
                color: s.highlight ? C.cream : C.ink,
                transition: "transform .25s ease",
                "&:hover": { transform: "translateY(-4px)" },
              }}
            >
              <Typography sx={{ ...label, color: s.highlight ? C.cream : C.muted, opacity: s.highlight ? 0.85 : 1 }}>{s.title}</Typography>
              {s.loading ? (
                <Skeleton width="60%" height={52} />
              ) : (
                <Typography sx={{ mt: 2, fontFamily: display, fontWeight: 700, fontSize: "2.25rem" }}>{s.value}</Typography>
              )}
              <Typography sx={{ fontSize: "0.875rem", fontFamily: sans, color: s.highlight ? C.cream : C.muted, opacity: s.highlight ? 0.85 : 1 }}>{s.note}</Typography>
            </Box>
          ))}
        </Box>

        {/* Activity + Actions */}
        <Box sx={{ mt: 2, display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" } }}>
          <Box
            sx={{
              p: 4,
              borderRadius: 4,
              border: `1px solid ${C.line}`,
              backgroundColor: C.creamCard,
              backgroundImage: "radial-gradient(rgba(28,25,21,0.08) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            <Typography sx={{ display: "flex", alignItems: "center", gap: 1, fontFamily: display, fontWeight: 600, fontSize: "1.5rem" }}>
              <AccessTimeIcon sx={{ color: C.orange }} /> Your activity
            </Typography>

            {isLoadingLoan && isConnected ? (
              <Box mt={3}>
                <Skeleton width="50%" height={40} />
                <Skeleton width="70%" />
                <Skeleton variant="rectangular" height={10} sx={{ mt: 2, borderRadius: 5 }} />
              </Box>
            ) : hasActiveLoan ? (
              <Box mt={3}>
                <Box sx={{ p: 3, borderRadius: 3, backgroundColor: C.ink, color: C.cream, mb: 3 }}>
                  <Typography sx={{ ...label, opacity: 0.7 }}>Active loan</Typography>
                  <Typography sx={{ fontFamily: display, fontWeight: 700, fontSize: "2.75rem", color: C.orange }}>
                    KSh {loanPrincipal.toLocaleString("en-KE")}
                  </Typography>
                  <Typography sx={{ opacity: 0.75, fontSize: "0.9rem", fontFamily: sans }}>
                    Total to repay: KSh {loanRepay.toLocaleString("en-KE")} (incl. 5% interest)
                  </Typography>
                </Box>

                {isOverdue && (
                  <Alert severity="error" sx={{ mb: 2, borderRadius: 3 }}>
                    This loan is overdue!
                  </Alert>
                )}

                <Box mb={3}>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography sx={{ fontSize: "0.875rem", color: C.muted, fontFamily: sans }}>Repayment progress</Typography>
                    <Typography sx={{ fontSize: "0.875rem", color: C.orange, fontWeight: 700, fontFamily: sans }}>{repaidPercent}%</Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={repaidPercent}
                    sx={{ height: 10, borderRadius: 999, backgroundColor: C.line, "& .MuiLinearProgress-bar": { borderRadius: 999, backgroundColor: C.orange } }}
                  />
                  <Typography sx={{ mt: 1, fontSize: "0.75rem", color: C.muted, fontFamily: sans }}>Due: {dueDateStr}</Typography>
                </Box>

                <Button
                  fullWidth
                  size="large"
                  onClick={needsRepayApproval ? handleApproveRepay : handleRepay}
                  disabled={isBusy && (pendingAction === "repay" || pendingAction === "approve_repay")}
                  sx={{ ...primaryBtn, py: 1.75, fontSize: "1.05rem", ...(needsRepayApproval ? { backgroundColor: C.ink, "&:hover": { backgroundColor: C.orange } } : {}) }}
                >
                  {isBusy && pendingAction === "approve_repay"
                    ? "Approving..."
                    : isBusy && pendingAction === "repay"
                      ? "Repaying..."
                      : needsRepayApproval
                        ? "Step 1: Approve Tokens"
                        : "Repay Now"}
                </Button>
              </Box>
            ) : userLoan?.repaid ? (
              <Alert
                icon={<CheckCircleIcon />}
                severity="success"
                sx={{ mt: 3, borderRadius: 3, backgroundColor: C.cream, color: C.ink, border: `1px solid ${C.orange}`, "& .MuiAlert-icon": { color: C.orange } }}
              >
                Your previous loan has been fully repaid. You can apply for a new one!
              </Alert>
            ) : (
              <Box sx={{ mt: 4, py: 6, textAlign: "center", borderRadius: 3, border: `1px dashed ${C.line}`, backgroundColor: C.creamCard }}>
                <Typography sx={{ fontFamily: display, fontSize: "1.15rem" }}>Nothing here yet</Typography>
                <Typography sx={{ mt: 0.5, fontSize: "0.875rem", color: C.muted, fontFamily: sans }}>
                  Start by depositing to the pool or applying for a loan.
                </Typography>
              </Box>
            )}
          </Box>

          <Box display="flex" flexDirection="column" gap={2}>
            <Button
              onClick={() => setDepositOpen(true)}
              disabled={!isConnected || isBusy || chain?.id !== sepolia.id}
              sx={bigAction(C.orange, C.cream)}
            >
              <Typography sx={{ ...label, opacity: 0.85 }}>Lend</Typography>
              <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.5rem" }}>Deposit to pool →</Typography>
            </Button>

            <Button
              onClick={() => setBorrowOpen(true)}
              disabled={!isConnected || !isVerified || hasActiveLoan || isBusy || chain?.id !== sepolia.id}
              sx={bigAction(C.ink, C.cream)}
            >
              <Typography sx={{ ...label, opacity: 0.7 }}>Borrow</Typography>
              <Typography sx={{ fontFamily: display, fontWeight: 600, fontSize: "1.5rem" }}>
                {!isConnected
                  ? "Connect wallet"
                  : !isVerified
                    ? "Verification required"
                    : hasActiveLoan
                      ? "✓ Loan active"
                      : "Apply for a loan →"}
              </Typography>
            </Button>

            {!isVerified && isConnected && (
              <Box sx={{ p: 3, borderRadius: 4, border: `1px solid ${C.orange}`, backgroundColor: C.creamCard }}>
                <Typography sx={{ fontSize: "0.9rem", color: C.muted, mb: 2, fontFamily: sans }}>
                  To borrow, you need to verify your student status.
                </Typography>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => setVerificationOpen(true)}
                  sx={{ fontFamily: sans, textTransform: "none", fontWeight: 600, borderRadius: 999, py: 1.2, borderColor: C.ink, color: C.ink, "&:hover": { borderColor: C.orange, color: C.cream, backgroundColor: C.orange } }}
                >
                  Request verification
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Container>

      {/* Footer */}
      <Container maxWidth="lg">
        <Box sx={{ mt: 10, py: 4, borderTop: `1px solid ${C.line}`, display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 1, justifyContent: "space-between", fontSize: "0.875rem", color: C.muted }}>
          <span>Secured by blockchain · Sepolia testnet</span>
          <span>5% fixed interest · Student-focused lending</span>
        </Box>
      </Container>

      {/* Deposit Dialog */}
      <Dialog open={depositOpen} onClose={() => !isBusy && setDepositOpen(false)} maxWidth="xs" fullWidth PaperProps={dialogPaper}>
        <DialogTitle sx={{ fontFamily: display, fontWeight: 700, fontSize: "1.75rem" }}>Deposit to pool</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: C.muted, mb: 1, fontFamily: sans }}>Enter the amount of lending tokens to deposit.</Typography>
          <Typography sx={{ ...label, color: C.orange, mb: 2 }}>Your balance: KSh {formattedBalance}</Typography>
          <TextField
            label="Amount (KSh)"
            type="number"
            fullWidth
            value={depositAmount}
            onChange={(e) => setDepositAmount(e.target.value)}
            inputProps={{ min: 0, step: "1" }}
            autoFocus
            sx={inputSx}
          />
          {depositAmount && needsDepositApproval && (
            <Alert severity="warning" sx={{ mt: 2, borderRadius: 3 }}>
              You need to approve token spending first (one-time step).
            </Alert>
          )}
          {depositAmount && !needsDepositApproval && (
            <Alert severity="success" sx={{ mt: 2, borderRadius: 3 }}>
              Token approval sufficient. Ready to deposit!
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setDepositOpen(false)} disabled={isBusy} sx={{ color: C.muted, textTransform: "none", fontFamily: sans }}>
            Cancel
          </Button>
          {needsDepositApproval && depositAmount ? (
            <Button onClick={handleApproveDeposit} disabled={isBusy} sx={{ ...primaryBtn, backgroundColor: C.ink, "&:hover": { backgroundColor: C.orange } }}>
              {isBusy && pendingAction === "approve_deposit" ? (isConfirming ? "Confirming..." : "Waiting...") : "Approve tokens"}
            </Button>
          ) : (
            <Button onClick={handleDeposit} disabled={isBusy || !depositAmount} sx={primaryBtn}>
              {isBusy && pendingAction === "deposit" ? (isConfirming ? "Confirming..." : "Waiting...") : "Deposit"}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Borrow Dialog */}
      <Dialog open={borrowOpen} onClose={() => !isBusy && setBorrowOpen(false)} maxWidth="xs" fullWidth PaperProps={dialogPaper}>
        <DialogTitle sx={{ fontFamily: display, fontWeight: 700, fontSize: "1.75rem" }}>Apply for a loan</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: C.muted, mb: 2, fontFamily: sans }}>
            Borrow up to KSh {MAX_LOAN_DISPLAY.toLocaleString("en-KE")}. You will repay{" "}
            {borrowAmount ? `KSh ${Math.round(Number(borrowAmount) * 1.05).toLocaleString("en-KE")}` : "principal + 5%"} within 120 days + 20-day grace period.
          </Typography>
          <TextField
            label={`Amount (KSh, max ${MAX_LOAN_DISPLAY.toLocaleString("en-KE")})`}
            type="number"
            fullWidth
            value={borrowAmount}
            onChange={(e) => setBorrowAmount(e.target.value)}
            inputProps={{ min: 0, max: MAX_LOAN_DISPLAY, step: "1" }}
            autoFocus
            sx={inputSx}
          />
          {borrowAmount && (
            <Box sx={{ mt: 2, p: 2, borderRadius: 3, backgroundColor: C.ink, color: C.cream }}>
              <Typography sx={{ ...label, opacity: 0.7 }}>You repay</Typography>
              <Typography sx={{ fontFamily: display, fontWeight: 700, fontSize: "1.75rem", color: C.orange }}>
                KSh {Math.round(Number(borrowAmount) * 1.05).toLocaleString("en-KE")}
              </Typography>
              <Typography sx={{ fontSize: "0.85rem", opacity: 0.75, fontFamily: sans }}>
                by{" "}
                {new Date(Date.now() + 140 * 24 * 60 * 60 * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setBorrowOpen(false)} disabled={isBusy} sx={{ color: C.muted, textTransform: "none", fontFamily: sans }}>
            Cancel
          </Button>
          <Button onClick={handleBorrow} disabled={isBusy} sx={primaryBtn}>
            {isBusy && pendingAction === "borrow" ? (isConfirming ? "Confirming..." : "Waiting...") : "Borrow"}
          </Button>
        </DialogActions>
      </Dialog>

      <VerificationDialog
        open={verificationOpen}
        onClose={() => setVerificationOpen(false)}
        walletAddress={address ?? ""}
        isVerified={isVerified}
      />

      <Snackbar
        open={toast.open}
        autoHideDuration={5000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.severity}
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          sx={{ width: "100%", borderRadius: 3, fontFamily: sans, backgroundColor: C.ink, color: C.cream, "& .MuiAlert-icon": { color: C.orange } }}
        >
          {toast.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}