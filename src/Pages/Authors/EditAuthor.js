import React, { useState, useEffect } from "react";
import "./Authors.css";
import { TextField, Button, InputAdornment } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import axios from "axios";

const EditAuthor = (props) => {
  const [authInput, setAuthInput] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (props.selectedAuther) {
      setAuthInput({
        first_name: props.selectedAuther.first_name || "",
        last_name: props.selectedAuther.last_name || "",
        email: props.selectedAuther.email || "",
        phone: props.selectedAuther.phone || "",
      });
    }
  }, [props.selectedAuther]);

  const handleChange = (e) => {
    setAuthInput({ ...authInput, [e.target.id]: e.target.value });
  };

  function handleSubmit(e) {
    e.preventDefault();

    axios
      .put(
        `${process.env.REACT_APP_API_URL}/author/updateauth/${props.selectedAuther._id}`,
        authInput,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      )
      .then(() => {
        props.setIsEditing(false);
      })
      .catch(() => {
        alert("Error updating author");
      });
  }

  function cancelHandler() {
    props.setIsEditing(false);
  }

  return (
    <div id="content" className="formstyle">
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2>Author Edit Form</h2>

        <TextField
          id="first_name"
          label="First Name"
          value={authInput.first_name}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircleIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          required
          id="last_name"
          label="Last Name"
          value={authInput.last_name}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircleIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          id="email"
          label="Email"
          value={authInput.email}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          required
          id="phone"
          label="Phone Number"
          value={authInput.phone}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 3 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PhoneIcon />
              </InputAdornment>
            ),
          }}
        />

        <Button variant="outlined" onClick={cancelHandler}>
          Cancel
        </Button>

        <Button variant="contained" type="submit" sx={{ ml: 2 }}>
          Update
        </Button>
      </form>
    </div>
  );
};

export default EditAuthor;
