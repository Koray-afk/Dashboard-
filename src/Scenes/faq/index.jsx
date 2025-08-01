import { Box , useTheme , Typography } from "@mui/material";
import Header from "../../Components/Header";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import { tokens } from "../../theme";

const FAQ = ()=>{
    const theme = useTheme()
    const colors=tokens(theme.palette.mode)

    return(
        <Box m="20px">
            <Header title="FAQ" subtitle="Frequently asked Questions" />
            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>} >
                    <Typography color={colors.greenAccent[500]} variant="h5" >
                        An Important Questions
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore non quia quod laudantium? Repellendus facilis perspiciatis eaque qui voluptates doloremque a dolore fugit! Neque sapiente delectus vitae voluptates blanditiis! Corrupti!
                    </Typography>
                </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>} >
                    <Typography color={colors.greenAccent[500]} variant="h5" >
                        Another important question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore non quia quod laudantium? Repellendus facilis perspiciatis eaque qui voluptates doloremque a dolore fugit! Neque sapiente delectus vitae voluptates blanditiis! Corrupti!
                    </Typography>
                </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>} >
                    <Typography color={colors.greenAccent[500]} variant="h5" >
                        your fav question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore non quia quod laudantium? Repellendus facilis perspiciatis eaque qui voluptates doloremque a dolore fugit! Neque sapiente delectus vitae voluptates blanditiis! Corrupti!
                    </Typography>
                </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>} >
                    <Typography color={colors.greenAccent[500]} variant="h5" >
                        An Important Questions
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore non quia quod laudantium? Repellendus facilis perspiciatis eaque qui voluptates doloremque a dolore fugit! Neque sapiente delectus vitae voluptates blanditiis! Corrupti!
                    </Typography>
                </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon/>} >
                    <Typography color={colors.greenAccent[500]} variant="h5" >
                        The last Question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore non quia quod laudantium? Repellendus facilis perspiciatis eaque qui voluptates doloremque a dolore fugit! Neque sapiente delectus vitae voluptates blanditiis! Corrupti!
                    </Typography>
                </AccordionDetails>
            </Accordion>

        </Box>
    )
}

export default FAQ