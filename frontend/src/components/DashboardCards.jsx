import { useEffect, useState } from "react";
import { Grid, Paper, Typography } from "@mui/material";

import { getInteractions } from "../services/interactionService";

function DashboardCards() {
  const [count, setCount] = useState(0);
  const [doctors, setDoctors] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getInteractions();

    setCount(data.length);

    const uniqueDoctors = [
      ...new Set(data.map((i) => i.doctor_name)),
    ];

    setDoctors(uniqueDoctors.length);
  };

  const cards = [
    {
      title: "Total Interactions",
      value: count,
    },
    {
      title: "Doctors",
      value: doctors,
    },
    {
      title: "AI Status",
      value: "Active",
    },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {cards.map((card, index) => (
        <Grid size={{ xs: 12, md: 4 }} key={index}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              textAlign: "center",
              borderRadius: 3,
            }}
          >
            <Typography variant="h6">
              {card.title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight="bold"
              mt={2}
            >
              {card.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}

export default DashboardCards;