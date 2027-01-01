// import { auth } from "@clerk/nextjs/server";
// import { redirect } from "next/navigation";

// async function HomePage() {
//   const { userId } = await auth();

//   // https://localhost:3000/sign-in/sso
//   // https://localhost:3000/sign-in/password-reset

//   if (userId) {
//     redirect("/projects");
//   } else {
//     redirect("/sign-in");
//   }
// }

// export default HomePage;

import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const { userId } = await auth();

  if (userId) {
    redirect("/projects");
  } else {
    redirect("/sign-in");
  }
}
