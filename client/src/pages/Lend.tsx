import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Grid,
  TextField,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Avatar,
  Chip,
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import SpeedIcon from "@mui/icons-material/Speed";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const GridItem = Grid as React.ElementType;

const C = {
  cream: "#F6EFE2",
  card: "#FBF7EF",
  black: "#1C1A17",
  orange: "#C2551F",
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
  "& .MuiFormHelperText-root": { color: C.muted, fontFamily: sans },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: C.border },
};

export default function Lend() {
  const benefits = [
    {
      icon: <TrendingUpIcon />,
      title: "5% Fixed Interest",
      note: "Predictable returns",
    },
    {
      icon: <VerifiedUserIcon />,
      title: "Verified Students Only",
      note: "Reduced risk",
    },
    {
      icon: <SecurityIcon />,
      title: "Blockchain Transparent",
      note: "All transactions on-chain",
    },
    {
      icon: <SpeedIcon />,
      title: "Instant Liquidity",
      note: "Withdraw anytime",
    },
  ];

  const stats = [
    { value: "5%", label: "Fixed annual interest", highlight: true },
    { value: "100%", label: "On-chain transparency", highlight: false },
    { value: "0", label: "Hidden fees", highlight: false },
    { value: "24/7", label: "Deposit & withdraw", highlight: false },
  ];

  const returns = [
    ["KSh 10,000 deposited", "KSh 500 interest"],
    ["KSh 50,000 deposited", "KSh 2,500 interest"],
    ["Interest rate", "5% fixed"],
  ];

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
                sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: C.orange }}
              />
              Lend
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
              Lend &amp;{" "}
              <Box component="em" sx={{ fontWeight: 400, color: C.orange }}>
                earn
              </Box>
              .
            </Typography>
            <Typography
              sx={{
                mt: 3,
                maxWidth: 520,
                fontFamily: sans,
                fontSize: "1.15rem",
                color: C.muted,
              }}
            >
              Deposit funds to the pool and earn 5% fixed interest while helping
              students achieve their educational goals.
            </Typography>
            <Box
              display="flex"
              gap={1.5}
              flexWrap="wrap"
              sx={{ mt: 4 }}
            >
              <Chip
                icon={<TrendingUpIcon sx={{ color: `${C.orange} !important` }} />}
                label="5% Fixed Returns"
                sx={{
                  bgcolor: C.black,
                  color: C.cream,
                  fontFamily: sans,
                  fontWeight: 500,
                  borderRadius: 999,
                  px: 1,
                  py: 2.5,
                }}
              />
              <Chip
                icon={<SecurityIcon sx={{ color: `${C.orange} !important` }} />}
                label="Blockchain Secured"
                sx={{
                  bgcolor: C.black,
                  color: C.cream,
                  fontFamily: sans,
                  fontWeight: 500,
                  borderRadius: 999,
                  px: 1,
                  py: 2.5,
                }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              bgcolor: C.black,
              color: C.cream,
              borderRadius: 4,
              p: 4,
            }}
          >
            <Typography sx={{ ...eyebrow, opacity: 0.7 }}>Fixed returns</Typography>
            <Typography
              sx={{
                fontFamily: display,
                fontWeight: 800,
                fontSize: "5rem",
                lineHeight: 1,
                color: C.orange,
              }}
            >
              5%
            </Typography>
            <Typography sx={{ fontFamily: sans, opacity: 0.8 }}>
              No hidden fees · withdraw anytime
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          {/* Deposit form */}
          <GridItem xs={12} md={8}>
            <Card
              elevation={0}
              sx={{
                bgcolor: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 4,
                height: "100%",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                <Box display="flex" alignItems="center" gap={2} mb={4}>
                  <Avatar
                    sx={{ bgcolor: C.black, color: C.orange, width: 56, height: 56 }}
                  >
                    <AccountBalanceIcon sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Typography
                    sx={{
                      fontFamily: display,
                      fontWeight: 600,
                      fontSize: "1.75rem",
                    }}
                  >
                    Deposit to lending pool
                  </Typography>
                </Box>

                <Box component="form">
                  <TextField
                    fullWidth
                    label="Amount to deposit (KSh)"
                    type="number"
                    variant="outlined"
                    placeholder="e.g. 50000"
                    helperText="You will earn 5% fixed interest while helping students"
                    sx={{ ...fieldSx, mb: 4 }}
                  />

                  <Box
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      bgcolor: C.cream,
                      border: `1px dashed ${C.border}`,
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1.5} mb={2}>
                      <LocalAtmIcon sx={{ color: C.orange }} />
                      <Typography sx={{ ...eyebrow, color: C.muted, fontWeight: 600 }}>
                        How your returns work
                      </Typography>
                    </Box>
                    {returns.map(([left, right]) => (
                      <Box
                        key={left}
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{
                          py: 1,
                          fontFamily: sans,
                          fontSize: 14,
                          color: C.muted,
                          borderBottom: `1px solid ${C.border}`,
                          "&:last-child": { borderBottom: 0 },
                        }}
                      >
                        <Box component="span">{left}</Box>
                        <Box
                          component="span"
                          sx={{ fontFamily: display, fontWeight: 700, color: C.black }}
                        >
                          {right}
                        </Box>
                      </Box>
                    ))}
                  </Box>

                  <Box mt={4}>
                    <Button
                      variant="contained"
                      size="large"
                      fullWidth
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
                        "&:hover": {
                          bgcolor: C.black,
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Deposit now
                    </Button>
                    <Typography
                      variant="body2"
                      sx={{ fontFamily: sans, color: C.muted, mt: 2, textAlign: "center" }}
                    >
                      Secure deposits · Instant transactions · Withdraw anytime
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </GridItem>

          {/* Benefits */}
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
                  Why lend with MicroLend?
                </Typography>
                <List sx={{ p: 0 }}>
                  {benefits.map((b, i) => (
                    <ListItem
                      key={b.title}
                      sx={{
                        px: 0,
                        py: 1.5,
                        gap: 2,
                        alignItems: "flex-start",
                        borderBottom:
                          i < benefits.length - 1
                            ? `1px solid ${C.onBlackBorder}`
                            : 0,
                      }}
                      disableGutters
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mt: 0.25,
                          "& .MuiAvatar-root": {
                            bgcolor: C.orange,
                            color: C.cream,
                            width: 32,
                            height: 32,
                          },
                        }}
                      >
                        <Avatar>{b.icon}</Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography
                            sx={{
                              fontFamily: sans,
                              color: C.cream,
                              fontWeight: 600,
                              fontSize: 15,
                            }}
                          >
                            {b.title}
                          </Typography>
                        }
                        secondary={
                          <Typography
                            variant="body2"
                            sx={{ fontFamily: sans, color: C.onBlack }}
                          >
                            {b.note}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </GridItem>
        </Grid>

        {/* Stats */}
        <Grid container spacing={3} mt={4}>
          {stats.map((s) => (
            <GridItem xs={12} sm={6} md={3} key={s.label}>
              <Box
                sx={{
                  height: "100%",
                  p: 3,
                  textAlign: "center",
                  borderRadius: 4,
                  bgcolor: s.highlight ? C.orange : C.card,
                  color: s.highlight ? C.cream : C.black,
                  border: `1px solid ${s.highlight ? C.orange : C.border}`,
                  transition: "transform .2s",
                  "&:hover": { transform: "translateY(-4px)" },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: display,
                    fontWeight: 800,
                    fontSize: "3rem",
                    lineHeight: 1,
                    mb: 1,
                  }}
                >
                  {s.value}
                </Typography>
                <Typography
                  sx={{
                    ...eyebrow,
                    color: s.highlight ? "rgba(246,239,226,0.85)" : C.muted,
                    letterSpacing: "0.12em",
                  }}
                >
                  {s.label}
                </Typography>
              </Box>
            </GridItem>
          ))}
        </Grid>

        {/* CTA */}
        <Paper
          elevation={0}
          sx={{
            mt: { xs: 6, md: 8 },
            p: { xs: 4, md: 8 },
            bgcolor: C.orange,
            color: C.cream,
            borderRadius: 5,
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: display,
              fontWeight: 800,
              fontSize: { xs: "2.25rem", md: "3.5rem" },
              lineHeight: 1,
            }}
          >
            Start earning today
          </Typography>
          <Typography
            sx={{
              fontFamily: sans,
              mt: 2,
              mb: 4,
              opacity: 0.9,
              fontSize: "1.1rem",
              maxWidth: 480,
              mx: "auto",
            }}
          >
            Join our community of lenders earning consistent returns while
            empowering the next generation of students.
          </Typography>
          <Box display="flex" gap={1.5} justifyContent="center" flexWrap="wrap">
            <Chip
              icon={<CheckCircleIcon sx={{ color: `${C.orange} !important` }} />}
              label="Smart Contract Secured"
              sx={{
                bgcolor: C.black,
                color: C.cream,
                fontFamily: sans,
                fontWeight: 500,
                borderRadius: 999,
                px: 1,
                py: 2.5,
              }}
            />
            <Chip
              icon={<LocalAtmIcon sx={{ color: `${C.orange} !important` }} />}
              label="Passive Income"
              sx={{
                bgcolor: C.black,
                color: C.cream,
                fontFamily: sans,
                fontWeight: 500,
                borderRadius: 999,
                px: 1,
                py: 2.5,
              }}
            />
            <Chip
              icon={<VerifiedUserIcon sx={{ color: `${C.orange} !important` }} />}
              label="Verified Borrowers"
              sx={{
                bgcolor: C.black,
                color: C.cream,
                fontFamily: sans,
                fontWeight: 500,
                borderRadius: 999,
                px: 1,
                py: 2.5,
              }}
            />
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}