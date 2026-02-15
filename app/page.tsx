import Header from "./components/Header";
import Anouncement from "./components/Anouncement";
import AlbumsList from "./components/AlbumsList";
import SinglesList from "./components/SinglesList";
import Footer from "./components/Footer";

import { releasesToBeAnounced } from "@/data";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 p-5">
      <Header />
      <Anouncement works={releasesToBeAnounced} />
      <h2 className="text-center text-2xl font-semibold mt-2">
        All Stuff by Me:
      </h2>
      <AlbumsList />
      <SinglesList />
      <Footer />
    </div>
  );
}
