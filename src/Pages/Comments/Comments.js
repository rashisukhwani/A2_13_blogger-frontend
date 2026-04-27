import React, { useState } from "react";
import { TextField, Button, InputAdornment } from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import DescriptionIcon from "@mui/icons-material/Description";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EventIcon from "@mui/icons-material/Event";
import axios from "axios";

const Comments = () => {
  const [formData, setFormData] = useState({
    Comments: "",
    subject: "",
    status: "",
    created: "",
    post_id: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  function handleSubmit(e) {
    e.preventDefault();

    axios
      .post(`${process.env.REACT_APP_API_URL}/comment/Postcommnents`, formData)
      .then(() => {
        alert("Comment added successfully");
        setFormData({
          Comments: "",
          subject: "",
          status: "",
          created: "",
          post_id: "",
        });
      })
      .catch(() => {
        alert("Error adding comment");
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
        <h2 style={{ marginBottom: "20px" }}>Comment Form</h2>

        <TextField
          name="Comments"
          label="Add Comments"
          value={formData.Comments}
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
          name="subject"
          label="Subject"
          value={formData.subject}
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

        <TextField
          required
          name="post_id"
          label="Post name"
          value={formData.post_id}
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

export default Comments;
