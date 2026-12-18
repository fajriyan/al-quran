import Navigation from "@/components/Navigation";
import AyatMarker from "@/components/AyatMarker";
import { useEffect, useMemo, useState, useRef, memo } from "react";
import { toast } from "react-hot-toast";
import { Link } from "react-router";
import html2canvas from "html2canvas";

const DetailSurahView = ({
   bookStats,
   Loading,
   dataDetails,
   dataTafsir,
   saveAyat,
   handleClickScroll,
   font,
   setFont,
   numbertosurah,
   currentBookmark,
   isFriday,
   toArabicNumber,
   togglePlay,
   formatTime,
   audioRef,
   activeTab,
   currentTime,
   duration,
   isPlaying,
   setActiveTab,
   activeMenu,
   setActiveMenu,
}) => {
   const [sideMenu, setSideMenu] = useState(false);
   const [copied, setCopied] = useState(null); // { nomor, type: "ar" | "idn" }
   const [menuPos, setMenuPos] = useState(null);

   useEffect(() => {
      if (activeMenu == null) return;
      const close = () => {
         setActiveMenu(null);
         setMenuPos(null);
      };
      window.addEventListener("scroll", close, { passive: true });
      window.addEventListener("resize", close);
      return () => {
         window.removeEventListener("scroll", close);
         window.removeEventListener("resize", close);
      };
   }, [activeMenu, setActiveMenu]);
   const [shareState, setShareState] = useState({
      open: false,
      loading: false,
      ayat: null,
      imageUrl: "",
   });
   const shareCardRef = useRef(null);

   const shareAyat = useMemo(() => dataDetails?.ayat?.find((item) => item.nomor === shareState.ayat), [dataDetails?.ayat, shareState.ayat]);

   const openShareCard = async (single) => {
      setShareState((prev) => ({ ...prev, open: true, loading: true, ayat: single.nomor, imageUrl: "" }));

      requestAnimationFrame(() => {
         requestAnimationFrame(async () => {
            try {
               const node = shareCardRef.current;
               if (!node) {
                  throw new Error("Card element not found");
               }

               const canvas = await html2canvas(node, {
                  backgroundColor: null,
                  scale: 2,
                  useCORS: true,
               });

               const imageUrl = canvas.toDataURL("image/png");
               setShareState((prev) => ({ ...prev, loading: false, imageUrl }));
            } catch (error) {
               console.error(error);
               toast.error("Gagal membuat share card");
               setShareState((prev) => ({ ...prev, loading: false }));
            }
         });
      });
   };

   const downloadShareCard = async () => {
      if (!shareState.imageUrl) return;

      const link = document.createElement("a");
      link.href = shareState.imageUrl;
      link.download = `${dataDetails?.nama_latin || "ayat"}-${shareState.ayat}.png`;
      link.click();
      toast.success("Share card berhasil diunduh");
   };

   const handleNativeShare = async () => {
      if (!shareState.imageUrl) return;

      try {
         const response = await fetch(shareState.imageUrl);
         const blob = await response.blob();
         const file = new File([blob], `${dataDetails?.nama_latin || "ayat"}-${shareState.ayat}.png`, {
            type: "image/png",
         });

         if (navigator.canShare?.({ files: [file] })) {
            await navigator.share({
               title: `${dataDetails?.nama_latin || "Al Quran Digital"}`,
               text: `Ayat ${shareState.ayat} dari ${dataDetails?.nama_latin}`,
               files: [file],
            });
            toast.success("Share card berhasil dibagikan");
            return;
         }

         throw new Error("Native share is not supported");
      } catch (error) {
         console.error(error);
         toast.error("Perangkat ini belum mendukung share file langsung");
      }
   };

   const closeShareModal = () => {
      setShareState({
         open: false,
         loading: false,
         ayat: null,
         imageUrl: "",
      });
   };

   const [openMenu, setOpenMenu] = useState(false);
   const [openSettings, setOpenSettings] = useState(false);

   return (
      <>
         <title>{`${dataDetails?.nama_latin ?? "Loading.."} | Al Quran Digital`}</title>
         <meta name="robots" content="index,follow" />
         <link rel="canonical" href={`https://al-quran.pages.dev/surah/${dataDetails?.nomor}`} />

         {bookStats == true ? (
            <div>
               <button className="btn-scroll hidden" id="scrollNoww" ref={() => document.getElementById("scrollNoww").click()} onClick={() => handleClickScroll()}>
                  Lanjutkan Membaca
               </button>
            </div>
         ) : null}

         <Navigation
            suratP={dataDetails?.nama_latin}
            turunP={dataDetails?.tempat_turun}
            jumlahP={dataDetails?.jumlah_ayat}
            artiP={dataDetails?.arti}
            loadP={Loading}
            singleSP={dataDetails}
         />
         <div className="container mx-auto selection:bg-blue-200 min-h-[90vh]">
            <div className="mt-4 min-h-screen px-3 lg:px-0 mb-10">
               {activeTab === 0 && (
                  <div className="p-4 bg-gray-50/50 dark:bg-gray-900 dark:border-gray-800 border border-slate-200 rounded-xl">
                     {Loading == false ? (
                        dataDetails?.ayat?.map((single) => (
                           <div
                              key={single.nomor + single.surah}
                              className="flex flex-wrap justify-end md:h-full md:items-center border-b dark:border-gray-800 border-slate-300 last:border-gray-50 pt-14 pb-5 md:py-9 relative"
                              id={"surahke" + single.nomor}
                           >
                              {/* Menu Control Start */}
                              <div className="text-xl flex justify-between md:block gap-1 px-3 top-2 w-full mb-3 md:w-fit md:mb-0 md:px-0 absolute left-0 border-b border-dashed border-slate-200 dark:border-gray-700 pb-2 md:border-0">
                                 <div className="flex md:block w-full gap-2">
                                    {/* Nomer & Surat */}
                                    <div
                                       className={` w-auto border border-b-3 hover:border-gray-700 rounded-md text-sm px-1 lg:mt-3 nunito font-semibold ${
                                          isFriday ? " border-yellow-800 dark:border-yellow-600" : " md:border-slate-200 dark:border-gray-400 "
                                       }`}
                                    >
                                       {single.surah} {" : "}
                                       {single.nomor}
                                    </div>
                                    {/* Copy Surat */}
                                    <div className="dropdown w-8 md:w-full dropdown-bottom md:mt-1">
                                       <button
                                          onClick={() => setOpenMenu(openMenu === single.nomor ? null : single.nomor)}
                                          tabIndex={0}
                                          className={`border border-b-3 hover:border-gray-700 border-slate-200 w-full dark:border-gray-400 rounded-md flex justify-center hover:bg-slate-100 dark:hover:bg-gray-700 cursor-pointer `}
                                       >
                                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-three-dots" viewBox="0 0 16 16">
                                             <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
                                          </svg>
                                       </button>
                                       <ul
                                          tabIndex={0}
                                          className={` absolute left-0 mt-2 z-50 menu p-1 text-[15px] shadow-md border rounded-md w-[150px] bg-white dark:bg-slate-800/60 backdrop-blur-md dark:border-gray-700 overflow-hidden transition-all duration-300 ease-in-out origin-top space-y-1
                                               ${openMenu === single.nomor ? "max-h-[300px] opacity-100 scale-y-100" : "max-h-0 opacity-0 scale-y-0 pointer-events-none"}
                                            `}
                                       >
                                          <li className="cursor-pointer hover:bg-gray-100 rounded-md">
                                             <span
                                                className="p-0 px-1"
                                                onClick={() => {
                                                   navigator.clipboard.writeText(single.ar).then(() => {
                                                      toast.success("Copy Ayat Berhasil");
                                                   });
                                                }}
                                             >
                                                Copy Ayat Ke : {single.nomor}
                                             </span>
                                          </li>
                                          <li className="cursor-pointer hover:bg-gray-100 rounded-md">
                                             <span
                                                className="p-0 px-1"
                                                onClick={() => {
                                                   navigator.clipboard.writeText(single.idn).then(() => {
                                                      toast.success("Copy Terjemahan Berhasil");
                                                   });
                                                }}
                                             >
                                                Copy Terjemahan
                                             </span>
                                          </li>

                                          {/* <li>
                                             <button className="p-0 px-1 text-left w-full" onClick={() => openShareCard(single)}>
                                                Share Card Ayat
                                             </button>
                                          </li>*/}
                                          {/* <li>
                                             <label
                                                htmlFor={`tafsir-modal-${single.nomor}`}
                                                id="btn-modal-4"
                                                className="p-0 px-1 cursor-pointer"
                                                onClick={(e) => e.stopPropagation()} // <-- penting
                                             >
                                                Tafsir Ayat ke : {single.nomor}
                                             </label>
                                          </li>*/}
                                       </ul>
                                    </div>
                                    {/* Put this part before </body> tag */}
                                 </div>
                                 {/* Bookmark */}
                                 <button
                                    onClick={() => saveAyat(single.surah, single.nomor, dataDetails.nama_latin)}
                                    className=" mt-1 w-6 md:w-full md:border md:border-b-3 hover:border-gray-700 rounded-md border-slate-200 dark:border-gray-400 flex justify-center items-center md:h-9 hover:bg-slate-100 dark:hover:bg-gray-700 cursor-pointer"
                                 >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-bookmark" viewBox="0 0 16 16">
                                       {currentBookmark === single.nomor ? (
                                          <path d="M2 15.5V2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.74.439L8 13.069l-5.26 2.87A.5.5 0 0 1 2 15.5m8.854-9.646a.5.5 0 0 0-.708-.708L7.5 7.793 6.354 6.646a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0z" />
                                       ) : (
                                          <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5V2zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1H4z" />
                                       )}
                                    </svg>
                                 </button>
                              </div>
                              {/* Menu Control End */}

                              <div className="arab sm:px-3 lg:pl-2 w-full md:w-[90%] lg:w-[94%]" style={{ fontSize: font.arab + "px" }}>
                                 {single.ar}
                                 {"  "}
                                 <AyatMarker
                                    className={isFriday ? "text-yellow-800 dark:text-yellow-200" : "text-green-800 dark:text-green-200"}
                                 >
                                    {toArabicNumber(single.nomor)}
                                 </AyatMarker>
                              </div>

                              <p className="w-full sm:px-3 text-left mt-2 text-[15px] lg:w-[94%] lg:mt-7 nunito lg:pr-2" style={{ fontSize: font.idn + "px" }}>
                                 {single.idn}
                              </p>
                           </div>
                        ))
                     ) : (
                        <>
                           {(() => {
                              const items = [];
                              for (let i = 0; i < 5; i++) {
                                 items.push(
                                    <div className="border-b py-5 px-3" key={i}>
                                       <div className="animate-pulse flex space-x-4">
                                          <div className="flex-1 py-1">
                                             <div className="flex justify-end mt-2">
                                                <div className="h-12 w-full bg-slate-200 rounded-md"></div>
                                             </div>
                                             <div className="grid grid-cols-3 gap-2 mt-9">
                                                <div className="h-3 bg-slate-200 rounded-sm col-span-2"></div>
                                                <div className="h-3 bg-slate-200 rounded-sm col-span-3"></div>
                                             </div>
                                          </div>
                                       </div>
                                    </div>,
                                 );
                              }
                              return items;
                           })()}
                        </>
                     )}
                  </div>
               )}
               {activeTab === 1 && (
                  <div
                      className="p-4 bg-gray-50/50 dark:bg-gray-900 dark:border-gray-800 border border-slate-200 rounded-xl relative"
                      onClick={() => setActiveMenu(null)}
                   >
                     <div
                        className="arab px-3 lg:px-4 w-full leading-loose"
                        style={{
                           fontSize: font.arab + "px",
                           textAlign: "justify",
                           direction: "rtl",
                        }}
                     >
                        {dataDetails?.ayat?.map((single) => (
                           <span
                              key={single.nomor + single.surah}
                              className={`relative cursor-pointer pr-2 rounded-md border ${
                                 activeMenu === single.nomor
                                    ? "bg-slate-200/70 dark:bg-gray-800 border-slate-400 dark:border-slate-600 ring-1 ring-slate-400/60 dark:ring-slate-500/40"
                                    : "hover:bg-slate-100 dark:hover:bg-gray-800 border-gray-50/50 dark:border-gray-900 dark:hover:border-slate-800 hover:border-slate-200"
                              }`}
                              aria-pressed={activeMenu === single.nomor}
                              onClick={(e) => {
                                 e.stopPropagation();
                                 setMenuPos({ x: e.clientX, y: e.clientY });
                                 setActiveMenu(activeMenu === single.nomor ? null : single.nomor);
                              }}
                           >
                              {/* Teks Ayat + Nomor */}
                              {single.ar}{" "}
                              <AyatMarker
                                 className={isFriday ? "text-yellow-800 dark:text-yellow-200" : "text-green-800 dark:text-green-200"}
                              >
                                 {toArabicNumber(single.nomor)}
                              </AyatMarker>
                              {/* Menu muncul saat ayat diklik */}
                              {activeMenu === single.nomor && (
                                 <div
                                    dir="ltr"
                                    className="fixed z-50 flex w-[170px] max-w-[calc(100vw-16px)] flex-col rounded-xl border border-slate-200 dark:border-gray-700 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md shadow-lg p-1 text-sm"
                                    style={{
                                       left: menuPos ? Math.min(Math.max(menuPos.x - 85, 8), window.innerWidth - 178) : 8,
                                       top: menuPos ? (window.innerHeight - menuPos.y > 190 ? menuPos.y + 12 : Math.max(8, menuPos.y - 128)) : 8,
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                 >
                                    <button
                                       className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left ${copied?.nomor === single.nomor && copied.type === "ar" ? "bg-slate-200 dark:bg-slate-700 font-medium" : "hover:bg-slate-100 dark:hover:bg-slate-700"}`}
                                       aria-pressed={copied?.nomor === single.nomor && copied.type === "ar"}
                                       onClick={() => {
                                          navigator.clipboard.writeText(single.ar).then(() => { toast.success("Ayat disalin"); setCopied({ nomor: single.nomor, type: "ar" }); }).catch(() => toast.error("Gagal menyalin"));
                                       }}
                                    >
                                       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-500">
                                          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                                          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                                       </svg>
                                       <span>{copied?.nomor === single.nomor && copied.type === "ar" ? "Disalin \u2713" : "Salin Ayat"}</span>
                                    </button>
                                    <button
                                       className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left ${copied?.nomor === single.nomor && copied.type === "idn" ? "bg-slate-200 dark:bg-slate-700 font-medium" : "hover:bg-slate-100 dark:hover:bg-slate-700"}`}
                                       aria-pressed={copied?.nomor === single.nomor && copied.type === "idn"}
                                       onClick={() => {
                                          navigator.clipboard.writeText(single.idn).then(() => { toast.success("Terjemahan disalin"); setCopied({ nomor: single.nomor, type: "idn" }); }).catch(() => toast.error("Gagal menyalin"));
                                       }}
                                    >
                                       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-500">
                                          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                                          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                                          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                                          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                                          <path d="M7 8h8" />
                                          <path d="M7 12h10" />
                                          <path d="M7 16h6" />
                                       </svg>
                                       <span>{copied?.nomor === single.nomor && copied.type === "idn" ? "Disalin \u2713" : "Salin Terjemahan"}</span>
                                    </button>
                                    <button
                                       className={`flex items-center gap-2 px-3 py-2 rounded-lg text-left ${currentBookmark === single.nomor ? "bg-slate-200 dark:bg-slate-700 font-medium" : "hover:bg-slate-100 dark:hover:bg-slate-700"}`}
                                       aria-pressed={currentBookmark === single.nomor}
                                       onClick={() => {
                                          saveAyat(single.surah, single.nomor, dataDetails.nama_latin);
                                       }}
                                    >
                                       <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-slate-500">
                                          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                                       </svg>
                                       <span>{currentBookmark === single.nomor ? "Tersimpan" : "Simpan Bookmark"}</span>
                                    </button>
                                 </div>
                              )}
                           </span>
                        ))}
                     </div>
                  </div>
               )}
            </div>

            {/*
            {dataDetails?.ayat?.map((single) => (
               <div key={single.nomor}>
                  <input type="checkbox" id={`tafsir-modal-${single.nomor}`} className="modal-toggle" />
                  <div className="modal md:items-start md:pt-10 px-3">
                     <div className="modal-box w-full max-w-7xl bg-white dark:bg-slate-800">
                        <label htmlFor={`tafsir-modal-${single.nomor}`} className="btn btn-sm btn-circle absolute right-2 top-2">
                           ✕
                        </label>
                        <h3 className="text-lg font-bold">
                           Tafsir {dataDetails.nama_latin} Ayat ke : {single.nomor}
                        </h3>
                        <p className="py-1 text-[16px] leading-[25px] text-justify">{dataTafsir?.data?.tafsir[parseInt(single?.nomor)]?.teks}</p>
                     </div>
                  </div>
             </div>
            ))}


            <div className="fixed left-[-9999px] top-0 pointer-events-none opacity-0">
               <div
                  ref={shareCardRef}
                  className="w-[1080px] min-h-[1350px] bg-linear-to-br from-slate-950 via-slate-900 to-emerald-950 text-white p-16 flex flex-col justify-between"
               >
                  <div>
                     <div className="flex items-center justify-between">
                        <div>
                           <p className="text-2xl tracking-[0.35em] uppercase text-emerald-200/80">Al Quran Digital</p>
                           <h2 className="mt-4 text-5xl font-bold">{dataDetails?.nama_latin || "Surah"}</h2>
                           <p className="mt-2 text-xl text-slate-200">
                              Ayat {shareState.ayat || "-"} {dataDetails?.arti ? `- ${dataDetails.arti}` : ""}
                           </p>
                        </div>
                        <div className="text-right">
                           <p className="text-sm uppercase tracking-[0.4em] text-emerald-200/80">Share Card</p>
                           <p className="mt-3 text-4xl font-arabic">{shareAyat ? toArabicNumber(shareAyat.nomor) : ""}</p>
                        </div>
                     </div>

                     <div className="mt-16 rounded-4xl border border-white/10 bg-white/8 backdrop-blur-md p-12 shadow-2xl">
                        <p className="text-right text-[54px] leading-[2.2] font-arabic text-white">{shareAyat?.ar || " "}</p>
                        <div className="mt-10 border-t border-white/10 pt-8">
                           <p className="text-2xl leading-[1.8] text-slate-100">{shareAyat?.idn || "Pilih ayat untuk membuat share card."}</p>
                        </div>
                     </div>
                  </div>

                  <div className="flex items-end justify-between gap-8">
                     <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-emerald-200/70">Dibagikan dari</p>
                        <p className="mt-3 text-2xl font-semibold">{window.location.origin}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-sm text-slate-300">Bismillah</p>
                        <p className="text-lg text-emerald-200">{dataDetails?.tempat_turun || ""}</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className={`modal ${shareState.open ? "modal-open" : ""}`}>
               <div className="modal-box w-full max-w-5xl bg-white dark:bg-slate-900">
                  <button type="button" className="btn btn-sm btn-circle absolute right-2 top-2" onClick={closeShareModal}>
                     ✕
                  </button>

                  <h3 className="text-lg font-bold">Share Card Ayat {shareState.ayat || "-"}</h3>
                  <p className="text-sm text-slate-500 mt-1">{dataDetails?.nama_latin}</p>

                  <div className="mt-4 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950">
                     {shareState.loading ? (
                        <div className="h-[420px] flex items-center justify-center text-white">Sedang menyiapkan kartu...</div>
                     ) : shareState.imageUrl ? (
                        <img src={shareState.imageUrl} alt="Share card ayat" className="w-full h-auto" />
                     ) : (
                        <div className="h-[420px] flex items-center justify-center text-white">Klik share pada menu ayat untuk membuat kartu.</div>
                     )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 justify-end">
                     <button type="button" className="btn btn-outline" onClick={downloadShareCard} disabled={!shareState.imageUrl}>
                        Download PNG
                     </button>
                     <button type="button" className="btn btn-primary" onClick={handleNativeShare} disabled={!shareState.imageUrl}>
                        Share
                     </button>
                  </div>
               </div>
            </div>

             */}

            <div className="flex justify-between w-max p-2 gap-2 border border-slate-200 shadow-md rounded-xl mb-3 fixed z-99 bottom-0 left-1/2 -translate-x-1/2 backdrop-blur-md bg-white/85 dark:bg-gray-800/50 dark:border-gray-700">
               {(() => {
                  if (dataDetails?.surat_sebelumnya !== false) {
                     return (
                        <Link
                           to={"/surah/" + numbertosurah[dataDetails?.surat_sebelumnya?.nomor]}
                           className="flex gap-2 px-2 sm:py-2.5 sm:px-3 text-xs items-center font-semibold rounded-xl text-white bg-linear-to-r hover:bg-linear-to-t from-slate-900 to-slate-700 dark:from-slate-800 dark:to-slate-600 border-none focus:ring-2 ring-offset-2 ring-slate-900"
                        >
                           <span className="hidden sm:block">{dataDetails?.surat_sebelumnya?.nama_latin ?? "Memuat Data"}</span>
                           <svg
                              className="w-5 h-5 text-white block sm:hidden"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              fill="none"
                              viewBox="0 0 24 24"
                           >
                              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 19-7-7 7-7" />
                           </svg>
                        </Link>
                     );
                     // eslint-disable-next-line eqeqeq
                  } else if (dataDetails?.surat_sebelumnya == false) {
                     return <div></div>;
                  }
               })()}

               <div className="border border-slate-200 pl-3 pr-1 rounded-lg bg-white dark:bg-gray-800/50 dark:border-gray-700 flex gap-2 items-center">
                  <div className="">
                     <p className="text-sm text-center font-medium">{dataDetails?.nama_latin ?? "Memuat Data"}</p>
                     <div className="text-xs text-center">
                        {formatTime(currentTime)} / {formatTime(duration)}
                     </div>
                  </div>
                  <audio ref={audioRef} src={dataDetails?.audio} preload="metadata" />

                  <button
                     onClick={togglePlay}
                     className="p-1 rounded-md bg-linear-to-r hover:bg-linear-to-t from-slate-800 to-slate-700 border-none hover:shadow-lg focus:ring-2 ring-offset-2 ring-slate-800"
                  >
                     {isPlaying ? (
                        <svg className="w-5 h-5 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                           <path
                              fillRule="evenodd"
                              d="M8 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H8Zm7 0a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1Z"
                              clipRule="evenodd"
                           />
                        </svg>
                     ) : (
                        <svg className="w-5 h-5 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                           <path fillRule="evenodd" d="M8.6 5.2A1 1 0 0 0 7 6v12a1 1 0 0 0 1.6.8l8-6a1 1 0 0 0 0-1.6l-8-6Z" clipRule="evenodd" />
                        </svg>
                     )}
                  </button>
                  <div className="relative">
                     <button
                        onClick={() => setOpenSettings(!openSettings)}
                        className="p-1 border h-full cursor-pointer rounded-md  text-gray-600 hover:text-flat-yellow-600 border-gray-red-300"
                        aria-label="Pengaturan tampilan"
                     >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-three-dots" viewBox="0 0 16 16">
                           <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
                        </svg>
                     </button>
                     {openSettings && (
                        <div className="absolute bottom-12 right-0 w-[220px] p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-gray-700 shadow-md">
                           <select
                              value={font.arab}
                              className="select select-bordered border-slate-700 select-sm w-full text-slate-800 dark:text-gray-200 dark:border-gray-700 bg-white dark:bg-slate-700"
                              onChange={(f1) => setFont((f) => ({ ...f, arab: f1.target.value }))}
                           >
                              <option value="20">🕌 Arab: Kecil</option>
                              <option value="25">🕌 Arab: Default</option>
                              <option value="30">🕌 Arab: Besar</option>
                              <option value="33">🕌 Arab: Sangat Besar</option>
                           </select>
                           <select
                              value={font.idn}
                              className="select select-bordered border-slate-700 select-sm w-full mt-2 text-slate-800 dark:text-gray-200 dark:border-gray-700 bg-white dark:bg-slate-700"
                              onChange={(f2) => setFont((f) => ({ ...f, idn: f2.target.value }))}
                           >
                              <option value="14">📖 Idn: Kecil</option>
                              <option value="16">📖 Idn: Default</option>
                              <option value="20">📖 Idn: Besar</option>
                              <option value="25">📖 Idn: Sangat Besar</option>
                           </select>
                           <div className="grid grid-cols-2 gap-2 mt-2">
                              <button
                                 onClick={() => setActiveTab(0)}
                                 className={`rounded-md border cursor-pointer py-1 text-xs font-medium transition-colors ${
                                    activeTab === 0
                                       ? "bg-slate-900 text-white dark:bg-slate-600 border-slate-900 dark:border-slate-600"
                                       : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-700"
                                 }`}
                              >
                                 List
                              </button>
                              <button
                                 onClick={() => setActiveTab(1)}
                                 className={`rounded-md border cursor-pointer py-1 text-xs font-medium transition-colors ${
                                    activeTab === 1
                                       ? "bg-slate-900 text-white dark:bg-slate-600 border-slate-900 dark:border-slate-600"
                                       : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-700"
                                 }`}
                              >
                                 Baca
                              </button>
                           </div>
                        </div>
                     )}
                  </div>
               </div>
               {(() => {
                  if (dataDetails?.surat_selanjutnya !== false) {
                     return (
                        <Link
                           to={"/surah/" + numbertosurah[dataDetails?.surat_selanjutnya?.nomor]}
                           className="flex gap-2 px-2 sm:py-2.5 sm:px-3 text-xs items-center font-semibold rounded-xl text-white bg-linear-to-r hover:bg-linear-to-t from-slate-900 to-slate-700 dark:from-slate-800 dark:to-slate-600 border-none focus:ring-2 ring-offset-2 ring-slate-900"
                        >
                           <span className="hidden sm:block">{dataDetails?.surat_selanjutnya?.nama_latin ?? "Memuat Data"}</span>
                           <svg
                              className="w-5 h-5 text-white block sm:hidden"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              fill="none"
                              viewBox="0 0 24 24"
                           >
                              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7" />
                           </svg>
                        </Link>
                     );
                  }
               })()}
            </div>
         </div>
      </>
   );
};

export default memo(DetailSurahView);
