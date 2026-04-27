import React, { useState } from "react";
import { TextField, Button, InputAdornment } from "@mui/material";
import TitleIcon from "@mui/icons-material/Title";
import DescriptionIcon from "@mui/icons-material/Description";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EventIcon from "@mui/icons-material/Event";
import axios from "axios";

const Posts = () => {
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    status: "",
    created: "",
    cat_id: "",
    auth_id: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  function handleSubmit(e) {
    e.preventDefault();

    axios
      .post(`${process.env.REACT_APP_API_URL}/post/addpost`, formData)
      .then(() => {
        alert("Post added successfully");
        setFormData({
          title: "",
          desc: "",
          status: "",
          created: "",
          cat_id: "",
          auth_id: "",
        });
      })
      .catch(() => {
        alert("Error adding post");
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
        <h2 style={{ marginBottom: "20px" }}>Add Post</h2>

        <TextField
          name="title"
          label="Title"
          value={formData.title}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <TitleIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          required
          name="desc"
          label="Description"
          value={formData.desc}
          onChange={handleChange}
          fullWidth
          multiline
          rows={4}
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

        <TextField
          required
          name="cat_id"
          label="Category ID"
          value={formData.cat_id}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EventIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          required
          name="auth_id"
          label="Author ID"
          value={formData.auth_id}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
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

export default Posts;
