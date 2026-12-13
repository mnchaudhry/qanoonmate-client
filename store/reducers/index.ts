import { combineReducers } from "redux";
import act from "./act-slice";
import aiSession from "./ai-session-slice";
import auth from "./auth-slice";
import betaRequest from "./beta-request-slice";
import caseLaw from "./case-law-slice";
import chat from "./chat-slice";
import clientSettings from "./client-settings-slice";
import client from "./client-slice";
import communication from "./communication-slice";
import consultation from "./consultation-slice";
import credits from "./credit-slice";
import dictionary from "./dictionary-slice";
import document from "./document-slice";
import draft from "./draft-slice";
import email from "./email-slice";
import faq from "./faq-slice";
import guide from "./guide-slice";
import lawyerSettings from "./lawyer-settings-slice";
import lawyer from "./lawyer-slice";
import newsletter from "./newsletter-slice";
import notification from "./notification-slice";
import payments from "./payment-slice";
import profile from "./profile-slice";
import summary from "./summary-slice";
import user from "./user-slice";
import waitlist from "./waitlist-slice";

const rootReducer = combineReducers({
  auth,
  act,
  lawyer,
  aiSession,
  consultation,
  caseLaw,
  dictionary,
  faq,
  guide,
  draft,
  summary,
  chat,
  client,
  notification,
  document,
  clientSettings,
  lawyerSettings,
  user,
  waitlist,
  betaRequest,
  email,
  communication,
  newsletter,
  credits,
  payments,
  profile,
});

export default rootReducer;
