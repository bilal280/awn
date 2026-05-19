import React from "react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link as InertiaLink } from "@inertiajs/react";
import {
    Container,
    Box,
    Paper,
    CssBaseline,
} from "@mui/material";

export default function GuestLayout({ children }) {
    return (
        <>
            <CssBaseline />
            <Container component="main" maxWidth="xs">
                <Box
                    sx={{
                        marginTop: 8,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                    }}
                >
                    <InertiaLink href="/">
                        <ApplicationLogo
                            sx={{ m: 1, width: "auto", height: 50 }}
                        />
                    </InertiaLink>
                    <Paper
                        elevation={3}
                        sx={{
                            mt: 3,
                            p: 4,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            width: "100%",
                        }}
                    >
                        {children}
                    </Paper>
                </Box>
            </Container>
        </>
    );
}
