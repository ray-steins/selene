import z from "zod";
import { ASSIGNMENT_REQUIREMENTS } from "../errors/assignment/requirements";
import { ASSIGNMENT_ERROR_MESSAGES } from "../errors/assignment/errorMessages";
import { AssignmentTypes } from "../assignments";
import { ResourceIdSchema } from "./GlobalSchema";

const requirements = ASSIGNMENT_REQUIREMENTS;
const messages = ASSIGNMENT_ERROR_MESSAGES;