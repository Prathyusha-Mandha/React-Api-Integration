
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GetDoctors, DeleteDoctor } from "../api/Doctor.api";
import { tokenstore } from "../auth/tokenstore";
import type { DoctorDto } from "../Types/Doctor";
import {
  Box,
  Button,
  CircularProgress,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const DoctorPage = () => {
  const [doctors, setDoctors] = useState<DoctorDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const data = await GetDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
      alert("Failed to load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
    const role = tokenstore.getRole();
    if (role) setUserRole(role);
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );
    if (!confirmDelete) return;

    try {
      await DeleteDoctor(id);
      alert("Doctor deleted successfully");
      fetchDoctors();
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Error deleting doctor");
    }
  };

  const handleEdit = (doctor: DoctorDto) => {
    if (userRole?.toLowerCase() === "admin") {
      navigate(`/update-doctor?id=${doctor.doctorId}`);
    } else {
      alert("Only admins can edit doctor details");
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        👨‍⚕️ Doctors Directory
      </Typography>

      {userRole?.toLowerCase() === "admin" && (
        <Box textAlign="right" mb={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/create-doctor")}
          >
            Add New Doctor
          </Button>
        </Box>
      )}

      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : doctors.length === 0 ? (
        <Typography variant="h6" textAlign="center" mt={5}>
          No doctors found
        </Typography>
      ) : (
        <TableContainer component={Paper} sx={{ mt: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Name</TableCell>
                <TableCell sx={{ color: "white" }}>Specialization</TableCell>
                <TableCell sx={{ color: "white" }}>Hospital ID</TableCell>
                {userRole?.toLowerCase() === "admin" && (
                  <TableCell sx={{ color: "white" }}>Actions</TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {doctors.map((doctor) => (
                <TableRow key={doctor.doctorId} hover>
                  
                  <TableCell>{doctor.name}</TableCell>
                  <TableCell>{doctor.specialization}</TableCell>
                  <TableCell>{doctor.hospitalId}</TableCell>
                  {userRole?.toLowerCase() === "admin" && (
                    <TableCell>
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(doctor)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(doctor.doctorId)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default DoctorPage;
