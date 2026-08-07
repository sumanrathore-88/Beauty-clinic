import TreatmentDetailsPage from "@/components/treatments/TreatmentDetailsPage/TreatmentDetailsPage";

export default async function Page({ params }) {
  const { id } = await params;

  return <TreatmentDetailsPage id={id} />;
}