import PatientDetailsPage from "@/components/patientDetails/PatientDetailsPage/PatientDetailsPage";

export default async function Page({ params }) {
  const { id } = await params;

  return <PatientDetailsPage patientId={id} />;
}