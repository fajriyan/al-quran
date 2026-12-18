import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import Fuse from "fuse.js";
import LinkProgresBars from "@/lib/LinkProgresBars";
import { useDoa } from "@/hooks/global";
import ProgresContext from "@/lib/ProgresContext";

const DailyPrayer = () => {
   const { loading: Loading, dataDoa: dataDoa } = useDoa();
   const [, setProgressBar] = useContext(ProgresContext);
   const [selectedDoa, setSelectedDoa] = useState(null);
   const [lastDoa, setLastDoa] = useState(null); // tetap ter-render selama exit animation
   const [searchParams, setSearchParams] = useSearchParams();
   const [query, setQuery] = useState(searchParams.get("q") || "");
   const [kategori, setKategori] = useState(searchParams.get("kategori") || "Semua");
   
   useEffect(() => {
      const params = {};
      if (query.trim()) params.q = query.trim();
      if (kategori !== "Semua") params.kategori = kategori;
      setSearchParams(params, { replace: true });
   }, [query, kategori]);
   
   const dialogRef = useRef(null);
   const searchInputRef = useRef(null);

   useEffect(() => {
      const handleKeyDown = (event) => {
         if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            searchInputRef.current?.focus();
         }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
   }, []);
   const [openVia, setOpenVia] = useState("pointer");

   useEffect(() => {
      const dlg = dialogRef.current;
      if (!dlg) return;
      if (selectedDoa && !dlg.open) dlg.showModal();
      if (!selectedDoa && dlg.open) dlg.close();
   }, [selectedDoa]);

   useEffect(() => {
      setProgressBar(false);
   }, []);

   function cleaner(text) {
      if (!text) return "";

      return text.replace(/sumber\s*:.*$/i, "").trim();
   }

   const allDoa = dataDoa.data || [];
   const grupOf = (d) => d.grup?.trim() || "Lainnya";
   // 44 grup sumber dipadatkan jadi 13 kategori ringkas untuk chip filter.
   const META_RULES = [
      ["Tidur & Malam", /tidur/],
      ["Perjalanan", /perjalanan/],
      ["Jenazah", /jenazah|wafat/],
      ["Keluarga", /istri|anak yang baru lahir|pernikahan|orang tua/],
      ["Harta & Hutang", /harta|hutang/],
      ["Sedih, Sakit & Musibah", /sedih|sulit|sakit|fenomena alam/],
      ["Shalat & Ibadah", /shalat|adzan|hari raya|wudhu|puasa|ramadhan/],
      ["Aktivitas Harian", /makan|rumah|majelis|berpakaian|kamar mandi/],
      ["Dzikir, Ilmu & Akhlak", /dzikir|ilmu|akhlak|adab/],
      ["Ampunan & Taubat", /ampun|istighfar|surga/],
      ["Perlindungan", /berlindung|perlindungan|musuh|zalim|setan|kecelakaan/],
      ["Kabar & Peristiwa", /kabar|kagum/],
   ];
   const META_ORDER = ["Umum & Kebaikan", "Perlindungan", "Tidur & Malam", "Perjalanan", "Shalat & Ibadah", "Keluarga", "Harta & Hutang", "Sedih, Sakit & Musibah", "Aktivitas Harian", "Dzikir, Ilmu & Akhlak", "Ampunan & Taubat", "Jenazah", "Kabar & Peristiwa"];
   const metaOf = (d) => {
      const g = grupOf(d).toLowerCase();
      return META_RULES.find(([, re]) => re.test(g))?.[0] || "Umum & Kebaikan";
   };
   const categories = useMemo(() => {
      const counts = new Map();
      allDoa.forEach((d) => counts.set(metaOf(d), (counts.get(metaOf(d)) || 0) + 1));
      return META_ORDER.filter((name) => counts.has(name)).map((name) => ({ name, count: counts.get(name) }));
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [dataDoa.data]);
   const filtered = useMemo(() => {
      const byKategori = kategori === "Semua" ? allDoa : allDoa.filter((d) => metaOf(d) === kategori);
      const q = query.trim();
      if (q.length < 2) return byKategori;
      const fuse = new Fuse(byKategori, {
         keys: [
            { name: "nama", weight: 3 },
            { name: "grup", weight: 2 },
            { name: "tag", weight: 2 },
            { name: "tr", weight: 1 },
            { name: "idn", weight: 0.5 },
         ],
         threshold: 0.3,
         ignoreLocation: true,
      });
      return fuse.search(q).map((r) => r.item);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [dataDoa.data, kategori, query]);

   return (
      <>
         <title>Kumpulan Doa Harian | Al Quran Digital</title>
         <meta name="robots" content="index,follow" />
         <link rel="canonical" href="https://al-quran.pages.dev/doa-harian" />
         <div className="bg-white dark:bg-slate-900 min-h-screen pb-10">
            <img
               src="https://images.unsplash.com/photo-1757043007816-7d4b1327a3d1?q=80&w=2532&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
               className="h-2 w-full object-cover object-top"
               alt=""
            />
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2  z-10 bg-white dark:bg-gray-700  shadow-md rounded-full">
               <LinkProgresBars
                  to="/"
                  className="flex gap-2 items-center text-sm border border-slate-300 dark:border-gray-700 px-3 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-gray-600"
               >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-book" viewBox="0 0 16 16">
                     <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783" />
                  </svg>{" "}
                  Buka Al Quran
               </LinkProgresBars>
            </div>

            <div className="container mx-auto text-slate-800 dark:text-slate-200 px-5 lg:px-0">
               <div className="pt-[80px] text-center flex items-center flex-col">
                  <h1 className="text-3xl font-semibold">Kumpulan Doa Harian </h1>
                  <p className="text-xs w-[80%] md:w-[50%] xl:w-[30%] mt-3">
                     Kumpulan doa Islam untuk keseharian yang disajikan dengan teks Arab, panduan transliterasi, serta terjemahan bahasa Indonesia
                  </p>
               </div>
               <div className="mt-8">
                  <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 sm:flex-row">
                     <div className="relative w-full flex-1">
                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" viewBox="0 0 16 16">
                        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.01 1.01 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
                     </svg>
                     <input
                        ref={searchInputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari doa… contoh: sebelum tidur, hutang, rezeki"
                        aria-label="Cari doa"
                        className="w-full rounded-xl border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-2.5 pl-10 pr-9 text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-slate-400"
                     />
                     {!query && (
                        <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-md border border-slate-300 dark:border-gray-600 px-1.5 py-0.5 text-[10px] text-slate-400 sm:flex">
                           ⌘K
                        </span>
                     )}
                     {query && (
                        <button type="button" aria-label="Hapus pencarian" onClick={() => setQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                           ✕
                        </button>
                     )}
                  </div>
                  <div className="relative w-full shrink-0 sm:w-64">
                     <select
                        value={kategori}
                        onChange={(e) => setKategori(e.target.value)}
                        aria-label="Filter kategori"
                        className="w-full appearance-none rounded-xl border border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-2.5 pl-3 pr-9 text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-slate-400"
                     >
                        <option value="Semua">Semua kategori ({allDoa.length})</option>
                        {categories.map((c) => (
                           <option key={c.name} value={c.name}>
                              {c.name} ({c.count})
                           </option>
                        ))}
                     </select>
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
                     </svg>
                  </div>
                  </div>
                  {!Loading && (
                     <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                        Menampilkan <b>{filtered.length}</b> dari {allDoa.length} doa{kategori !== "Semua" && (<> kategori <b>{kategori}</b></>)}
                     </p>
                  )}
               </div>

               <div className="mt-10 container mx-auto grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 lg:gap-4 sm:gap-4 gap-4 mb-14">
                  {!Loading
                     ? filtered.map((doa) => (
                          <button
                             type="button"
                             onClick={(e) => {
                                setOpenVia(e.detail === 0 ? "key" : "pointer");
                                setLastDoa(doa);
                                setSelectedDoa(doa);
                             }}
                             className="relative rounded-lg w-full text-left shadow-xs border-dashed border border-slate-300 dark:border-slate-600 hover:border-slate-800 dark:hover:border-slate-100 bg-white dark:bg-gray-800/50 overflow-hidden cursor-pointer transition-[border-color] duration-(--kn-dur-fast) ease-(--kn-ease-out)"
                             key={doa.id}
                          >
                             <div className="absolute right-3 top-0 border-l border-b border-r border-dashed rounded-b-lg border-slate-400 px-2 pb-1 flex gap-2 font-serif z-2">
                                {doa.id}
                             </div>

                             <div className="p-4 relative overflow-hidden h-full">
                                <img
                                   src="https://png.pngtree.com/png-clipart/20230516/original/pngtree-islamic-corner-frame-png-image_9162616.png"
                                   className="absolute w-32 top-0 left-0 z-0 opacity-20"
                                   alt="kaligrafi"
                                   width="auto"
                                   height="auto"
                                   title="kaligrafi"
                                   loading="lazy"
                                />
                                <p className="relative z-2 mb-1 line-clamp-1 text-xs font-medium text-slate-500 dark:text-slate-400">{grupOf(doa)}</p>
                                <h2 className={`card-title mb-0 font-serif relative z-2 text-lg! line-clamp-1`}>{doa.nama}</h2>
                                <p className="text-left text-sm poppins relative z-2 mt-1 line-clamp-3 min-h-[60px]">{cleaner(doa.tentang)}</p>

                                <div className="flex gap-3 items-center justify-between border-t border-r-slate-300 dark:border-gray-700 mt-4 pt-2">
                                   <div className="flex gap-3 items-center">
                                      {doa.tag.filter((t) => t !== "umum").map((tag) => (
                                         <p key={tag} className="flex items-center gap-1 capitalize text-sm poppins">
                                            {tag}
                                         </p>
                                      ))}
                                      
                                      {!Loading && filtered.length === 0 && (
                                         <div className="col-span-full rounded-xl border border-dashed border-slate-300 dark:border-slate-600 py-14 text-center">
                                            <p className="font-serif text-lg font-semibold">Doa tidak ditemukan</p>
                                            <p className="mt-1 text-sm text-slate-500">Periksa kata kunci atau kategori yang dipilih.</p>
                                            <button type="button" onClick={() => { setQuery(""); setKategori("Semua"); }} className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white">
                                               Atur ulang pencarian
                                            </button>
                                         </div>
                                      )}
                                   </div>
                                </div>
                             </div>
                          </button>
                       ))
                     : Array.from({ length: 12 }).map((_, index) => (
                          <div
                             className="card w-full shadow-xs border-dashed border border-slate-300 dark:border-slate-500 hover:border-slate-800 dark:hover:border-slate-100 bg-white bg-linear-to-bl dark:from-slate-800 dark:to-gray-900"
                             key={index}
                          >
                             <div className="p-5 md:p-6 flex flex-col gap-2 animate-pulse text-black/0">
                                <p className="mb-0 w-72 bg-slate-400 rounded-md">...</p>
                                <p className="text-left font-serif w-52 bg-slate-400 rounded-md">...</p>
                                <p className="w-28 bg-slate-400 rounded-md">...</p>

                                <div className="card-actions justify-start">
                                   <button className="w-52 btn btn-sm bg-linear-to-r hover:bg-linear-to-t from-slate-800 to-slate-700 border-none hover:shadow-lg focus:ring-2 ring-offset-2 ring-slate-800 text-slate-200"></button>
                                </div>
                             </div>
                          </div>
                       ))}
               </div>

                 <dialog
                    ref={dialogRef}
                    data-kn-dialog
                    data-open-via={openVia}
                    aria-label={selectedDoa?.nama}
                    className="fixed inset-x-3 top-10 mx-auto max-h-[calc(100dvh-5rem)] w-full max-w-7xl overflow-y-auto rounded-2xl bg-white dark:bg-slate-800 shadow-xl backdrop:bg-black/50"
                    onClose={() => setSelectedDoa(null)}
                    onClick={(e) => {
                       if (e.target === dialogRef.current) setSelectedDoa(null);
                    }}
                 >
                            <button
                            type="button"
                            aria-label="Tutup dialog"
                            onClick={() => setSelectedDoa(null)}
                            className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm hover:bg-slate-100 dark:hover:bg-gray-700"
                         >
                            ✕
                         </button>
                   {lastDoa && (
                   <div className="px-6 pt-5 pb-6">
                      <div className="text-lg font-serif font-semibold flex items-center gap-2 pr-10">
                         <svg
                            className="w-6 h-6 shrink-0 text-gray-800 dark:text-gray-200"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="none"
                            viewBox="0 0 24 24"
                         >
                            <path
                               stroke="currentColor"
                               strokeLinecap="round"
                               strokeLinejoin="round"
                               strokeWidth="2"
                               d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4"
                            />
                         </svg>

                         {lastDoa?.nama}
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{lastDoa.grup}</p>
                      <div className="arab text-[25px]! ">{lastDoa.ar}</div>
                      <div className="mt-7 border-t border-slate-400 pt-8 relative">
                         <div className="mt-2 flex gap-2 items-center flex-wrap absolute top-[-23px] bg-white dark:bg-slate-800 pr-2">
                            {lastDoa.tag.map((tag) => (
                               <span
                                  key={tag}
                                  className="border block border-slate-300 px-3 text-sm capitalize py-0.5 rounded-lg text-slate-700 dark:border-slate-700 dark:text-gray-200"
                               >
                                  {tag}
                               </span>
                            ))}
                         </div>

                         <p className="text-lg font-semibold mb-1">Terjemahan Doa :</p>
                         <div className="text-sm">{lastDoa.idn}</div>
                      </div>

                      <div className="mt-5">
                         <p className="text-lg font-semibold mb-1">Tentang Doa :</p>
                         <div className="text-sm">{cleaner(lastDoa.tentang)}</div>
                      </div>
                   </div>
                )}
                </dialog>
            </div>
         </div>
      </>
   );
};

export default DailyPrayer;
