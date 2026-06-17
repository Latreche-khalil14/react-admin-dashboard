import React, { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useTheme } from "@mui/material";
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  CircularProgress,
} from "@mui/material";
import {
  AdminPanelSettingsOutlined,
  LockOpenOutlined,
  SecurityOutlined,
  EditOutlined,
  DeleteOutlined,
  AddOutlined,
} from "@mui/icons-material";
import Header from "../../components/Header";

const Team = () => {
  const theme = useTheme();

  // State variables
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState("add"); // 'add' | 'edit'
  
  const initialFormState = {
    id: "",
    name: "",
    email: "",
    age: "",
    phone: "",
    access: "User",
  };
  const [formData, setFormData] = useState(initialFormState);
  const initialErrorState = {
    name: "",
    email: "",
    age: "",
    phone: "",
  };
  const [formErrors, setFormErrors] = useState(initialErrorState);

  // Load / Fetch data
  useEffect(() => {
    const saved = localStorage.getItem("team_members");
    if (saved) {
      setTeamData(JSON.parse(saved));
      setLoading(false);
    } else {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          const formatted = data.map((user, index) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            age: Math.floor(Math.random() * 40) + 20,
            phone: user.phone,
            access: index % 3 === 0 ? "Admin" : index % 3 === 1 ? "Manager" : "User",
          }));
          localStorage.setItem("team_members", JSON.stringify(formatted));
          setTeamData(formatted);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          // Fallback to static data if API fails
          import("./data").then((mod) => {
            localStorage.setItem("team_members", JSON.stringify(mod.rows));
            setTeamData(mod.rows);
            setLoading(false);
          });
        });
    }
  }, []);

  // Handlers
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      const updated = teamData.filter((member) => member.id !== id);
      setTeamData(updated);
      localStorage.setItem("team_members", JSON.stringify(updated));
    }
  };

  const handleOpenAdd = () => {
    setFormData(initialFormState);
    setFormErrors(initialErrorState);
    setDialogType("add");
    setOpenDialog(true);
  };

  const handleOpenEdit = (member) => {
    setFormData(member);
    setFormErrors(initialErrorState);
    setDialogType("edit");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required.";
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Invalid email format.";
    }
    if (!formData.age) {
      errors.age = "Age is required.";
    } else if (isNaN(Number(formData.age)) || Number(formData.age) <= 0) {
      errors.age = "Age must be a positive number.";
    }
    if (!formData.phone.trim()) errors.phone = "Phone is required.";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    let updated;
    if (dialogType === "add") {
      const newMember = {
        ...formData,
        id: teamData.length > 0 ? Math.max(...teamData.map((m) => m.id)) + 1 : 1,
        age: Number(formData.age),
      };
      updated = [...teamData, newMember];
    } else {
      updated = teamData.map((member) =>
        member.id === formData.id ? { ...formData, age: Number(formData.age) } : member
      );
    }

    setTeamData(updated);
    localStorage.setItem("team_members", JSON.stringify(updated));
    setOpenDialog(false);
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 50,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "name",
      headerName: "Name",
      width: 150,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    { 
      field: "age", 
      headerName: "Age", 
      width: 60,
      align: "center", 
      headerAlign: "center" 
    },
    {
      field: "phone",
      headerName: "Phone",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "access",
      headerName: "Access",
      width: 120,
      align: "center",
      headerAlign: "center",
      renderCell: ({ row: { access } }) => {
        return (
          <Box
            sx={{
              p: "5px",
              width: "99px",
              borderRadius: "3px",
              textAlign: "center",
              display: "flex",
              justifyContent: "space-evenly",
              backgroundColor:
                access === "Admin"
                  ? theme.palette.primary.dark
                  : access === "Manager"
                  ? theme.palette.secondary.dark
                  : "#3da58a",
            }}
          >
            {access === "Admin" && (
              <AdminPanelSettingsOutlined
                sx={{ color: "#fff" }}
                fontSize="small"
              />
            )}
            {access === "Manager" && (
              <SecurityOutlined sx={{ color: "#fff" }} fontSize="small" />
            )}
            {access === "User" && (
              <LockOpenOutlined sx={{ color: "#fff" }} fontSize="small" />
            )}
            <Typography sx={{ fontSize: "13px", color: "#fff" }}>
              {access}
            </Typography>
          </Box>
        );
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      align: "center",
      headerAlign: "center",
      renderCell: ({ row }) => {
        return (
          <Box display="flex" gap={0.5}>
            <IconButton
              size="small"
              color="primary"
              onClick={() => handleOpenEdit(row)}
            >
              <EditOutlined fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={() => handleDelete(row.id)}
            >
              <DeleteOutlined fontSize="small" />
            </IconButton>
          </Box>
        );
      },
    },
  ];

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Header title={"TEAM"} subTitle={"Managing the Team Members"} />
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddOutlined />}
          onClick={handleOpenAdd}
          sx={{ textTransform: "none", borderRadius: 2 }}
        >
          Add Member
        </Button>
      </Box>

      <Box sx={{ height: 600, mx: "auto", display: "flex", justifyContent: "center", alignItems: "center" }}>
        {loading ? (
          <CircularProgress />
        ) : (
          <DataGrid
            rows={teamData}
            // @ts-ignore
            columns={columns}
            sx={{ width: "100%" }}
          />
        )}
      </Box>

      {/* Add / Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight="bold">
          {dialogType === "add" ? "Add New Team Member" : "Edit Team Member"}
        </DialogTitle>
        <DialogContent dividers>
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
            <TextField
              name="name"
              label="Name"
              value={formData.name}
              onChange={handleInputChange}
              error={!!formErrors.name}
              helperText={formErrors.name}
              fullWidth
              required
            />
            <TextField
              name="email"
              label="Email"
              value={formData.email}
              onChange={handleInputChange}
              error={!!formErrors.email}
              helperText={formErrors.email}
              fullWidth
              required
            />
            <Box display="flex" gap={2}>
              <TextField
                name="age"
                label="Age"
                type="number"
                value={formData.age}
                onChange={handleInputChange}
                error={!!formErrors.age}
                helperText={formErrors.age}
                sx={{ flex: 1 }}
                required
              />
              <FormControl sx={{ flex: 1 }}>
                <InputLabel id="dialog-access-label">Access Level</InputLabel>
                <Select
                  labelId="dialog-access-label"
                  name="access"
                  value={formData.access}
                  onChange={handleInputChange}
                  label="Access Level"
                >
                  <MenuItem value="Admin">Admin</MenuItem>
                  <MenuItem value="Manager">Manager</MenuItem>
                  <MenuItem value="User">User</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <TextField
              name="phone"
              label="Phone"
              value={formData.phone}
              onChange={handleInputChange}
              error={!!formErrors.phone}
              helperText={formErrors.phone}
              fullWidth
              required
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog} color="inherit" sx={{ textTransform: "none" }}>
            Cancel
          </Button>
          <Button onClick={handleSave} variant="contained" color="primary" sx={{ textTransform: "none" }}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Team;
