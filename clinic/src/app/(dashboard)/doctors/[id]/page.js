import DoctorDetailsPage from "@/components/doctors/DoctorDetails/DoctorDetailsPage/DoctorDetailsPage";

export default function Page({ params }) {
  return (
    <DoctorDetailsPage
      doctorId={params.id}
    />
  );
}