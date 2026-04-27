import React, { useState } from "react";
import "./Authors.css";
import { TextField, Button, InputAdornment } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import axios from "axios";

const AddAuthor = (props) => {
  const [authInput, setAuthInput] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setAuthInput({ ...authInput, [e.target.id]: e.target.value });
  };

  function handleSubmit(e) {
    e.preventDefault();

    axios
      .post(`${process.env.REACT_APP_API_URL}/author/addauth`, authInput, {
        headers: {
          token: localStorage.getItem("token"),
        },
      })
      .then(() => {
        setAuthInput({
          first_name: "",
          last_name: "",
          email: "",
          phone: "",
        });
        props.setIsAdding(false);
      })
      .catch(() => {
        alert("Error adding author");
      });
  }

  function cancleHandler() {
    props.setIsAdding(false);
  }

  return (
    <div id="content" className="formstyle">
      <form autoComplete="off" onSubmit={handleSubmit}>
        <h2>Author Add Form</h2>

        <TextField
          id="first_name"
          label="First Name"
          value={authInput.first_name}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircleIcon />
              </InputAdornment>
            ),
          }}
          fullWidth
          sx={{ mb: 3 }}
        />

        <TextField
          required
          id="last_name"
          label="Last Name"
          value={authInput.last_name}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircleIcon />
              </InputAdornment>
            ),
          }}
          fullWidth
          sx={{ mb: 3 }}
        />

        <TextField
          id="email"
          label="Email"
          value={authInput.email}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon />
              </InputAdornment>
            ),
          }}
          fullWidth
          sx={{ mb: 3 }}
        />

        <TextField
          required
          id="phone"
          label="Phone Number"
          value={authInput.phone}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PhoneIcon />
              </InputAdornment>
            ),
          }}
          fullWidth
          sx={{ mb: 3 }}
        />

        <Button variant="outlined" color="secondary" onClick={cancleHandler}>
          Cancel
        </Button>

        <Button variant="outlined" color="secondary" type="submit">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default AddAuthor;
