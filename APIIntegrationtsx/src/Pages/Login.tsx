import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { getToken } from "../api/auth.api";
import { tokenstore } from "../auth/tokenstore";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Container,
  Avatar,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

export default function Login() {
  const [username, setUname] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { token, role } = await getToken({ username, password });
    tokenstore.set(token);
    tokenstore.setRole(role?.roleName ?? null);
    console.log("Token:", tokenstore.get());
    console.log("Stored role:", tokenstore.getRole());
    if (role?.roleName === "Admin") {
      nav("/create-doctor", { replace: true });
    } else {
      nav("/doctors", { replace: true });
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 4,
            backdropFilter: "blur(12px)",
            backgroundColor: "rgba(255, 255, 255, 0.85)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar
              sx={{
                bgcolor: "primary.main",
                width: 64,
                height: 64,
                mb: 2,
                boxShadow: 2,
              }}
            >
              <LockIcon sx={{ fontSize: 34 }} />
            </Avatar>

            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              sx={{ color: "primary.main" }}
            >
              Login
            </Typography>

            <Box component="form" onSubmit={onSubmit} sx={{ mt: 2, width: "100%" }}>
              <TextField
                fullWidth
                label="Username"
                value={username}
                onChange={(e) => setUname(e.target.value)}
                margin="normal"
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  mt: 3,
                  mb: 1,
                  borderRadius: 3,
                  py: 1.2,
                  textTransform: "none",
                  fontWeight: "bold",
                  boxShadow: 3,
                  background:
                    "linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)",
                  "&:hover": {
                    background:
                      "linear-gradient(90deg, #1565c0 0%, #1e88e5 100%)",
                    boxShadow: 6,
                  },
                }}
              >
                Login
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
