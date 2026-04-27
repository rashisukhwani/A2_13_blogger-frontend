import React, { useState } from "react";
import { TextField, Button, InputAdornment } from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import DescriptionIcon from "@mui/icons-material/Description";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EventIcon from "@mui/icons-material/Event";
import axios from "axios";

const Category = () => {
  const [formData, setFormData] = useState({
    cat_name: "",
    cat_desc: "",
    status: "",
    created: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  function handleSubmit(e) {
    e.preventDefault();

    axios
      .post(`${process.env.REACT_APP_API_URL}/category/addcat`, formData)
      .then(() => {
        alert("Category added successfully");
        setFormData({
          cat_name: "",
          cat_desc: "",
          status: "",
          created: "",
        });
      })
      .catch(() => {
        alert("Error adding category");
      });
  }

  return (
    <div
      id="content"
      style={{
        padding: "20px",
        backgroundColor: "rgb(237, 229, 229)",
        boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: "20px" }}>Category</h2>

        <TextField
          name="cat_name"
          label="Category Name"
          value={formData.cat_name}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <CategoryIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          required
          name="cat_desc"
          label="Category Description"
          value={formData.cat_desc}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <DescriptionIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          name="status"
          label="Status"
          value={formData.status}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <VisibilityIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          required
          name="created"
          type="date"
          value={formData.created}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          InputLabelProps={{ shrink: true }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EventIcon />
              </InputAdornment>
            ),
          }}
        />

        <Button variant="outlined" color="secondary" type="submit">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default Category;
