import { http } from "./http";

export interface SubmissionPayload {
  name: string;
  nationalId: string;
  dob: string;
  gender: string;
  address: string;
  phone: string;
  email: string;
  country: string;
  state: string;
  city: string;
  maritalStatus: string | number;
  dependents: number;
  employmentStatus: string;
  monthlyIncome: number;
  housingStatus: string;
  financialSituation: string;
  employmentCircumstances: string;
  applicationReason: string;
}

const simulateApiDelay = (ms: number = 2000) => 
  new Promise(resolve => setTimeout(resolve, ms));

export async function submitApplication(payload: SubmissionPayload) {
  await simulateApiDelay(2000 + Math.random() * 1000); // 2-3 seconds
  
  const response = await http.post("/submissions", payload);
  return response.data;
}
