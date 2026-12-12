import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "./ui";

// Goes to the previous page, or to Home when this page was opened directly
const BackButton = ({ className = "" }) => {
  const navigate = useNavigate();

  // The router numbers its history entries: 0 means there is no earlier page of this site
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"));

  return (
    <Button variant="outline" size="sm" className={className} onClick={goBack}>
      <FiArrowLeft aria-hidden="true" />
      Back
    </Button>
  );
};

export default BackButton;
