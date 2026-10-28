import type { Metadata } from "next";
import PageHero from "../page-hero";
import Finder from "./finder";

export const metadata: Metadata = { title: "Find Your Nearest Chair" };

export default function Locations() {
  return <main>
    <PageHero n="02" label="FIND YOUR NEAREST CHAIR" marker="02 — LOCATIONS" title={<>Хамгийн ойрын<br /><em>сандлаа ол.</em></>} intro="Баталгаажсан байршил, ажиллах цаг, үнэ, үйлчилгээний төлөв. Нээлттэй болон удахгүй нээгдэх байршлыг ялгаж харуулна." />
    <Finder />
  </main>;
}
