const burger = document.querySelector(".burger");
const mobileMenu = document.querySelector(".mobile-menu");
const closeMenu = document.querySelector(".close-menu");

if(burger){
    burger.addEventListener("click", ()=>{
        mobileMenu.classList.add("active");
    });
}

if(closeMenu){
    closeMenu.addEventListener("click", ()=>{
        mobileMenu.classList.remove("active");
    });
}

const albums = [
    {
        id: 1,
        title: "20.05.2026 Оркестр - моя семья",
        cover: "images/events2.jpg",

        photos: [
            "https://sun9-71.userapi.com/s/v1/ig2/86BtAFnk0tU0stcyOsZvKvdAG1uy3rhCXPNbgy3WoMgCYWpz4GdCBFQ4WvvfVg4Egps2tsNq2vZW5aYa8a7kPdUI.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=2100x0",
            "https://sun9-69.userapi.com/s/v1/ig2/2yBj8qfFsDeSM1Kmz8BmHGdD8ruRLnxDiS2yClTdMR0AIfHHO_moZoxzb2JCpbyG_3feqMA2AXdhe4_bg2LaAFLY.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=2100x0",
            "https://sun9-8.userapi.com/s/v1/ig2/zcffgALb3OBLuDH6kr4dRxa1tp4JS9i3YyoDuvAjn2hD1egT0M_B8wUsFy5LA1BRix1hi-9ytBfUyVf2vvaCz3ZO.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=2100x0",
            "https://sun9-63.userapi.com/s/v1/ig2/9u4pEJVxPct-lhJapJ2-T92laOoPScPoXr9Xdq4lTBCcTwfn3EOLiBNfhaFBJcGO4OI0WHFKrZuImMuC9cU5_bvQ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=2100x0",
            "https://sun9-70.userapi.com/s/v1/ig2/93H53gXrh4hx4cDn-Uj7QJiE93_pgZNr9KVBYdEEku52isELsovC5WXF5Wk_ICanBlX3Ne5UyhGKsFQEqwpvkL9O.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1280x0",
            "https://sun9-3.userapi.com/s/v1/ig2/_-2x7kk9PuFmzPWbZ7hLwybeHR7-JK0pG3Z6lpXPPK1wVITj6FdXwMF9BFti1cm9jb3x0YnubKmt0e2Be4YtgA_H.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-66.userapi.com/s/v1/ig2/xL78o7R1J9abMlZrbpNpA33Gcu3wgotV29N3ToBcVqPZJAMspLGTW8BD5R7SSRMdj19nzIViCK-1L9AIWcZq1BM9.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-62.userapi.com/s/v1/ig2/qiv5xKNP6E1nk88qM2kZD98QrU7WWVeW7tXsbKTdi-1Zt2IyD77WsKU8RkdVQzSoQjhE27V8qLmnqlvg7rBsPBjH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-56.userapi.com/s/v1/ig2/FEPC3ovA1_Gkh2wXgtgSd8vHSRJsgnQNxVdPKYvsv2tVQFQON5REbJnXPsYd0HhgbEh9dF-Rz-WRDifUaCAppJdk.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-77.userapi.com/s/v1/ig2/iZ1iwIDV2qSuEnZErzlhwIa6IYJvM9MeKSorfbKK3T6-2hORKypzrzmembewnIWu0gU7sK3tTfgA3yhBMb-hxh4b.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/7TuTpGYPIPIo7qa2CIsavuhyK6AEC2g_EhDq_Yhyqz-bS4xMA3vqjXPAmCNj5XH99ZI116zkRjpraEvAknVU0KoZ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-31.userapi.com/s/v1/ig2/GrwE4jyEFYLWxGVIgaMl94pIx4vzMUiGtxfupCNwswwjsKK2sOPRj73VWtx8jHrkxGJU-_gv6yWUm_rcDDD_33bQ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-43.userapi.com/s/v1/ig2/Te-HXU4Sb5UwR8GP0Az-_ugW6hEtaWNaWJK2jnqL8hWlThsbw3cxuhUQO0luqzS4qxrq8xnaurYTdf3-7wkLcGpx.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-34.userapi.com/s/v1/ig2/MA-toyg76W9rU1BSdvM3PVeEiqDTyhwMykK8HmKU62wj1xSyeUiIaYCzoeTdJJdrmM8HJDGin_9QGT3xGPfGs4gK.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-22.userapi.com/s/v1/ig2/kXcdNCAliagAUoPvzDw0JyGpnQ-SydgoWQq6TXFli05_NCvrAQ2G81ZjPIXfRaxtQEdtmtW05qDzAwnV7fkUBJHd.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-68.userapi.com/s/v1/ig2/nUViIKcygLmfuOybdmUGl3Nu78BZiw289yUhI14yKfu577Zgl59Ipx6B-oJQED99pPh-BW3b766QHcqmN0gliacj.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-15.userapi.com/s/v1/ig2/b8dgVINqvx9UE-29KLO_U73LaQAuPHA1sq0ClXB5tsTMhJfbujr-4OSZCgsMaCYwlwDTfpYEqptIiw8yCllGUTON.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-57.userapi.com/s/v1/ig2/udpbv4BEXASqGaslPuQ3yXMmDXfpH7jAZtrQXZ96QwVgkm9BujnxEk2nbOZPD_sofnLoP9uGokkQfGJO0HDqTmQr.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-49.userapi.com/s/v1/ig2/RFqjyucn5M6G9GL8KD_3wAHVZ0bapHsAEccGpJ_XnBsf6JHW_srYlncYWW3kaYFlx-m31Je_tGJEzPIis5dMEW9y.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-12.userapi.com/s/v1/ig2/xd0YgKnlBRwLSeagBH2oWKxfOOssLgIQEIwICEPUmxXih_ntMdmpmyz7vx0Rwin8_GcEPs_4Wv_aFrPm6UcJXeF8.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-57.userapi.com/s/v1/ig2/thrVKwXip0DhcBvU6BPMH4AOdLcK-MkHlUfI4H0g4uqGlIntra2x7yNxbpJez9KCeioIV9wvmsWfO-BsdM70IG-A.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-13.userapi.com/s/v1/ig2/USTAHRvihKvKknqU3rgkvdoyxN0fFbCwuyfsx0nDEIVQGmbejLbGVILv9JAZeQDujSH7dn8Nwc-yRGAgFY72y8qp.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-31.userapi.com/s/v1/ig2/CFjtqdCM67bAOsC0PrFaM3MQ5LNFZt07GqQ7AlQCnLxkjzeKXzS34HjvgvICUzKzfk9jAkyI21atC-s50I3XYUk1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-72.userapi.com/s/v1/ig2/CfQsQgIL5DlwEM0I5ktd4g7ih_kNesm704AyP9twS2xVPR2-lRoL9qRPmWRSgdfYaxZgfbELHYc6xRw2eprbz4kX.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-24.userapi.com/s/v1/ig2/4ixrmiD-lcBUOSdudlyPEDTMdWqKgpMQxNf70mt0hGKpystnSdhnlOffB3qIh0i4L8hOj3e41h5LYLujuYptDPMH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-44.userapi.com/s/v1/ig2/7Cqmy3uTn4KSoji89wUUsRm3Hwf0AyEZE2KJ5L3fxHvuFnX0XjXUfK4ggpW-XQApPLI9YyAYmYRnW94yws232AXl.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-29.userapi.com/s/v1/ig2/JI2AhvvDrPHbtaxyhtNEZIvHB7y1ElJuF3wTW9QFEiEsaz15h5Cnpo6GaWYLE-INRhpFG7JfWt7Cmgd8jAv6PCyK.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-37.userapi.com/s/v1/ig2/ziIOntV3bU89ApD50r0hY8o_Ruazl0dMMVNbtPevo-_gO_5cluUZ4N7NbBeZvFlSpiI9uSCLXsZDmvrjIE6HooGY.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-41.userapi.com/s/v1/ig2/Lkj6KpZf-UK2lmdsCd_wwQdcHLZ6fXUEFxi8mgS2dyErjFQX36w8X3nB7axy-XAlXdWb04uKs6z02nvcJqFtTc6c.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-80.userapi.com/s/v1/ig2/MBDk2OYn5P0rMVvmAGC0Nk_iAlqOCBlipZ0lnQh8_uBwNXtOkqKsrhEed02qNpHnv4ZMLcrhsNtvXSwiWO2JOm_E.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-40.userapi.com/s/v1/ig2/rCtu0K9SyOf51wKRseikdKxy3plrPcSQ6sZmbfJ76xNaa6CXz-Qjc8sw3OtDjh_iPcGtLLxo0fmY9jFv3ewKEfQ8.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/PaaPqYv32UooYwoYbJQFPS4RRUKnbIiQB1KE8NsYnkkA56hflJVaq4m3UDhqXo6OCEgQjd4i3GOkbexlnozc2Nbf.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-22.userapi.com/s/v1/ig2/WyNTnH0RGoMl2V5d9zheBtaSe_y-wfgRtczDaX1XXKU7navfwZLOq6gnjX971QkZmzsbyEr7EitZSCpDjpji5VNS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-25.userapi.com/s/v1/ig2/rS1vV0M-k87i6hwLrCG7nBMcjABjgTHbt65wwLgInbUBGoAyMoDx8gbdog-L2QDESpCjVeErQ9sTAbXgSPsMrPVH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-55.userapi.com/s/v1/ig2/Mj_hIv8u-q0ix1gZJHg1Yd5SHqGwLDmzCUpPIVkZU-0sH-cT1q4vvPGjwceiSP5IEQU2k7ISvqDgMbIX9fDR_eEA.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/vXi1160Fc-r3ErZrtmgdNemzd033ZdrBhZG4p2CWkq0HUqh-kYqBbJGItkSQTUVy1qToAggrzfBjJfU0Tp_h6wSp.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-35.userapi.com/s/v1/ig2/ltDYoTnXOMRQ0wlMrxtGs2N6NK_8SlNNHd3CInI3MdoSyOaA-ReMXJuvnl5eI1WD_OL_GS85_HKQjH5una-0LPSN.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-17.userapi.com/s/v1/ig2/mKRflB0zIs9y3Q8kTImW0NPcEqwrhyU4EyeOPoU1WNnXpKU1dugVPL2g3Jq5UhrqpbK48K2lFddZ7ANYPb9DAJ8T.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-5.userapi.com/s/v1/ig2/HxasnxnES4o57-2mEbmRHWp1jjzYfrcoVIgH-qO-v40jw6xzkfVLpH8ai9vZR3QdaBNI_fqFt83LSwSRn5qm6yA1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-16.userapi.com/s/v1/ig2/XPV5LEmmwTS65-LMr_qot_rKuf2s2yffdvibygWI0YjpQhjvHoz2fhJDB8alECnsuEan4ouXbDkNVd2KKZHKtVc9.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-61.userapi.com/s/v1/ig2/i3lKkxBey_MLEdX_4wg1d5joJaNhkw0ewEPzJ7czcusGHzJWTa_yTs1ZiszlxhTdVxhjqoN52lFzGtZT5YcYr3Qy.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-48.userapi.com/s/v1/ig2/2lDZDKaUPLtjYRI7xYVP7ufanIQehfUPZSHOn3OZFtCeR2HLsrZj-WJfbMF3Q4vfWtKuBArICNwQuyqZlZiPzsn1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-20.userapi.com/s/v1/ig2/VSXpmbetkiovs0yVdWEl8_5KkdmR0hJ0WV8pPf14EMlib2MGuGGbgkyEW-48WqZl-ZWNyH_QYBYlFKlmXk_Kt2-Z.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-71.userapi.com/s/v1/ig2/VUE77wVU4dmXCE6h5bv8HfwxPvb8nn1WksHye8t8oNXQzTgxiTsZ9qTpLHRISrJTov575eNPTyumFFFOqts3LD60.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-7.userapi.com/s/v1/ig2/OczwW2KxfV6Z8DRW5mGOvDP8KebnmbtP1tk83tcVDMvlUVDA2_DrGQ9dbGbBpeVvwUo2NwLKoKZP11Zvtw3WDhCK.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-35.userapi.com/s/v1/ig2/cLQnvtT4z_CzJN2WglkjlBm1kRdjAjYvz2rt8zryYc53_e4C6opkRfId6XyaS0qAaK_9B97l6E1IdK73tF5zrlBm.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-20.userapi.com/s/v1/ig2/8C5Bk7tyFswdecCOfMdPeXeOE1RFK0m9_hB-BTv_IRtGJKnvjwT_CB4SE0_B6zuWW3qvXO7JwfA0Mh31mvf9v7dm.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-44.userapi.com/s/v1/ig2/GYjiOWyaCEcohTK_h7lJ1k-OvQz8vybTnnZCdWuqLpo_SoMQ16V5jNSdkL2-8lu_QM5J78NBSN7GFi0vPcGCjFI3.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-76.userapi.com/s/v1/ig2/25tf09SqPm0nw5hYLBD1f_xL3tKAcBs9MdjZR8svDXEKzsDCPjr6lVU0dd0zKNGM8nhHtSW09u1yxmeMJJAnwfwD.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-4.userapi.com/s/v1/ig2/EdIGjPQcuGfj9x4ihFyGn3E7jSH5sazHwrYhzHoXeBmPANlzypSDtgo-zwpSbug2WArH9bKSv45JHtXsV2EUlmcS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-14.userapi.com/s/v1/ig2/uAIvZZN-u_8eKldEOO_k6C0l2NHNhMdCcBwO4A3kdxFEwRRSX0_LXgTSkj4Rdd9eHyNkh_Mzq-IXpFQnJpA4TgZ8.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-84.userapi.com/s/v1/ig2/2f1CPGkgCotR72bz4M0vp8_Kwi3AO9UuyiSf6YU7Q4T_uiHwFqaHgSGsjVlk7YEOgDSXr4I_UDGq1OyUZ_vtNSsS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-52.userapi.com/s/v1/ig2/spTpkDCXgB9-6V4iwT3dLY73-nshOJ0UvsqdWpATX8NIaXxrhcdZN_ttjiuFa1AK185LDCZTRGuKKMcWmdbR7xm8.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-42.userapi.com/s/v1/ig2/jfNR2U2OuvPefy9oYaAmMxgKDYfvB9dxLzLnqO0gLBIq4Jqbn4RnJ5rvng8ayz39z8QrliHxVmmgyyE2Z-o0U1ae.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-55.userapi.com/s/v1/ig2/NHk7Ct4UOA3uwI6eK--RmFwWFL2bb4NBhvY9GFEY_t4HFCIl2_qRPeF_t_qhQMAvcj7pwrTMvEv73H_vVueZgoZH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-28.userapi.com/s/v1/ig2/Vvy1PcCeVl9TCaeftywXkuE0fUqtEuuhvbHdRtkYGfdxjt6l3tBwvaQUN3iZD6Ys3arugvUIv8vO47ksbqi6xa_l.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-86.userapi.com/s/v1/ig2/j8H7w_SopG9Cnt_5JY3QKF4t-lRACXl9tBs3iB_ZN_o9xChjpbziDQXduG_-mVK9jU7jjbRY1OYxzuzqUTuOpAQ8.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-82.userapi.com/s/v1/ig2/45qFb7OlFI7-vrBQqxxHR6IPUyXG50Gt_f3VqTIohK_dT8S4I4oE0jScrImxYK1LkGXHHaKn61kru1BGymc4veva.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-29.userapi.com/s/v1/ig2/W9-cLG7E0uUKGxlUpQ5IQXMtLYIDVIvIyZuJvWX15xX0LGbQ6y509jilKX4H4RqzOhfdvxI8mXKWKAGUgovF73UH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-88.userapi.com/s/v1/ig2/UD-czF_2EO5NE8eh4qIeZkp20F0AgS36_2D2ozMMilhUPIxGZ-fhBcb3BQC6Rrl_olfmDpxKhmy8gaH7KJc7vHJq.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-57.userapi.com/s/v1/ig2/Hv9-ZTklQfpppQ4mPc-dAQi6yre7ZG76vcsQ0g5F40UaWM4bVdvjtSpZD-g2rLCn0hicem6kVdv54_lG4DLMRgnT.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-71.userapi.com/s/v1/ig2/DS629PmPMa0nFWK7A1L_62aXlna_ySTEVylf_s_j-_W8OSnX7W6a8yyiumbRsmez72sqpqBOFA1nTb8kCGeVRd8n.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-55.userapi.com/s/v1/ig2/__m-miY3IsSEgrG7YCuuJcaOmH0yrsc6nXpHmTB4QZ1c6EG_-pnVId9H55wn0B0w4ApQzt79Nl056rK4G3Sz9Wmv.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-44.userapi.com/s/v1/ig2/ZC4ARDDM3SpelK0xvsHNGy5_uGv5Uggrsk0IHQoinhH5wkDHAbK8CvrzCtI78ZVCpAvLnpnI_oG0BFkbq16iCBHq.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-59.userapi.com/s/v1/ig2/Qc1Uk-ITqPjnHXN4RRr2ktEWBmxwVejbsPHymcnIpfWaHu6BXcTDxRBY_T6Apa3k2CKjcPmx87tsgXULMtuSyFqF.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-43.userapi.com/s/v1/ig2/rO08WqdTEn2JJ_EiS4k3Bang8446Mf661OrgUAe-RE13M1nWo70hpRFD1HhQuNV8yS76uHg2GbGmDG1sZlRkC7s0.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-46.userapi.com/s/v1/ig2/5Y-CMMu0h0154_OflqSg1avxb4YHjYB2gfI7HnIwLqTHY9b3RJJKaQJzueWFb-twhfm8MW_SH8b7VMKX0MurkLwZ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-75.userapi.com/s/v1/ig2/Ztfrs2Xv4iJugPMTUqrH4gLv_tjjLHgLPpYyaeQiUxAw32Bwlh1OyYf9XvrJoADxNo0RZelGDcFYWkzlCr3zkR5_.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-13.userapi.com/s/v1/ig2/X2tMuSBrmBk4PtFyxvwN5itTacnmCMW0s1HHN4H5rPL4e2K6AOot_MpfrWAEXSCq41oRM_PCQIZShjM9tM1tz-uc.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0"
        ]
    },

    {
        id: 2,
        title: "14.04.2026 Концерт в Капелле",

        cover: "images/events3.jpg",

        photos: [
            "https://sun9-84.userapi.com/s/v1/ig2/nEif6bG1jMXBtP0VCx2f5KK8BW2l9dVgxTrT_IRHO_D7RX3HtqYdMXDoXsRv8v-uty1Pr_TUHu9V4rcZbUliUkcG.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=2100x0",
            "https://sun9-44.userapi.com/s/v1/ig2/ypMh5CbKYUqUZxHXfEab2_hD0-weoUw6ZvZImVc9bBoAw890kVRgRgQ-bRrVE2c5XiWbRyDVQ1KQEC3f9M-cjc-P.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-46.userapi.com/s/v1/ig2/Enx4SiQENw80VpPzO7CmlqDCeY468HUqP5UTNlzKhok6z6FM4kzhVjAAD-Rd8lwE6p3c56_O2X-jrbiI3Ldwojb8.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-31.userapi.com/s/v1/ig2/rNiAlEtIu_kMekYOUlajBDGsc69MqSUFyYjWNE0b41qHcQ2cQJl52iak8PqRJyNLH7t8P6xNCoXpTF46vpU3Sj7M.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-66.userapi.com/s/v1/ig2/5SIKNHjVCZ-9M8hZJWXwMipWWn3Pcqf5u23CvaxDsd62FOr_MM7bFI2HtBpBpelyw0O7n2mTHFqObdeWiRmHWPqZ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-6.userapi.com/s/v1/ig2/a2MfWoELKa5lrz3hO3vRMNqmWZIcUSFAhGXq-gfxVxfOlY5pJqfPJwmotoS9ehQ5TI3i6OaYD5FzHUXvNVrAFvQY.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-86.userapi.com/s/v1/ig2/It8tR1gdOenmxUxXM7iUQuxAtvxFYnCdY66Vn8F6Nqt9m_ZqB7P-X02VGeOFRQ8FtSUpplwMRFmTksLoIGGNWo4x.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-64.userapi.com/s/v1/ig2/6w6DG5CGDSkEQxzrZnn5qfIzVdKSaXj4OicfSEe79ek87xNZe35jXP8Ue2BK2bTaA8u-3u96st_U9HyVUlz1rmP7.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-19.userapi.com/s/v1/ig2/BDwmBAxet540Z3JnR65zeXAfGLbiDSvDKBy5moin5OLD7PHfL3GhfI0XUmrr-fKIVA7HfgG3BejZYicRxvf6bQqS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-18.userapi.com/s/v1/ig2/aqqGqgYfdYUKtF2NfoDpa6OpgQREgAs1L-A1h7M6ja9wA0e3GTvF0SgyRTBeNwDcGKNXBDo-wIp4ibD_RNpohV_e.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-33.userapi.com/s/v1/ig2/8Yi6fAwHT_t71iB_UwLpE6aKs-Y0znISaypo-Ev2KtchHe5Ndfp-y9Y3UfdDvMFEVyKMxIbnZVfbBMevQhXYj-Ri.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-17.userapi.com/s/v1/ig2/ay6U0m1mQgZPSadbPFnR4GXb2v7qNAiSZbSd85gZwtl9vHgc9InE49tUv6WgBjRdmBoPFLG5akNUWOLw3Qr-EqyE.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-16.userapi.com/s/v1/ig2/xxoXKgIj9UXo05_yHz033GlX4GpiZA1_U48vGkayAfaoqeHhZR3_1MIO-PTcFoZWk0Ny5WTQMNc-6IvEWlnHLn_x.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-45.userapi.com/s/v1/ig2/dsy9mWbu38OT5T18ydia3H24pQ_qB0y6FQ6YUsS9GHgYTsuTas9uW2U9GAvAtZpCxjaPmdopt-TWppETFAFoTXWq.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-4.userapi.com/s/v1/ig2/z1Kggx3XLVp-2voJbNVwXiq-bnb-jKgX_0bJIVQbaJSVjrnDIcGNmsYc0UnNGRzvzW9VR1rBfBnlIUS9pvE3JgyP.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-53.userapi.com/s/v1/ig2/vlM87uZ8nKQn3jhBF1EaJDu6QD3MZrnO3WgvDPp9LVdK944wATgzaiChhYeJt4k8iQlP1Ji9sEfC9Qh99Q3uR1j8.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-43.userapi.com/s/v1/ig2/PEvXtSQQmORlOf5n82ydD64HMbIZn49mbd92Wj8SLQTCwOWjGtBRURGKZta3dIZNPW_cdB41qKQE4ZDtT80u7UMR.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-86.userapi.com/s/v1/ig2/PG9FESeIYT48Z6fWi2WCgC78tfQp8l4Dzqoi3UuEcP-bhsR9wZ9Wvpfm5WGqh8c4_BEgIANnf0zdOgEXw_W9lBNo.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/skZPZBD2zjtq-zXteo3X1kLnFB4KJ3lqf1hWo7n1htLvGlaKoMcSr8n5dpE_UHEBk0hoju1z24muPsQMxTOJbdfu.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-18.userapi.com/s/v1/ig2/T_HLZK6Mt12SG6nhaNk2dz7qArUZ9b75jZmXwcTN4hxALslvhOlC69pLQFhymLFwQHaHLAHSTN1PfjBrZxJt9kQh.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-80.userapi.com/s/v1/ig2/sDU78ZAZLRyRv2CBhOzehVS9EoWkLk7XWCupiX13mCFULc1vCYt9ITPn7MAbUqbxQsL1P0k2SY4cSkTF_LG4cadx.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-41.userapi.com/s/v1/ig2/XyN5Jo4Hy6VRMc4Rce6kFV6InCh3kSZ0Fr3TDVVKOJfn9LwdBThao9c0RI_1L3Ly6KqhueRxaOzEwFTtaJl4pDXG.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-38.userapi.com/s/v1/ig2/gq_vlJm8L1eea4ERM_TpnkX7XuouAdc1bTZ1TKSCpucE5sga4BCihiBQQQt6mYqVO7oSglmgUeywAQeKS3KTfWic.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-27.userapi.com/s/v1/ig2/Qg0rGLbCFgGmpgscI0UaGQ0xS4QdnJevEtbwkk1CdIWFemsi80rN5gU7IQTRXu_ShlzOF14pMpne2g3egmeXxxpp.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-86.userapi.com/s/v1/ig2/DGEknsnNvYAC6l7K114G8DmQpZhICKFvRRBTqpMd-dqt8y99tyQCCvuzAbbNaO0FZTLMP-vw0EM9Y-jWHl5mLtH9.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-31.userapi.com/s/v1/ig2/iThZ8FHhWDl8Uiyc4HJvNMP3AQYHfLAluS39P8thf5tO14tbyX1X5fr8bnPAH49VGsIc6XqNgwa4Re7PMIwGMKPZ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-49.userapi.com/s/v1/ig2/ORhxc8hy-Zn9bJQywyaDlaxQnIaOqu5mNw0pOORwURZnacKOMKb9AikS5gP99RJqkbfx6ugxF9QB7uQeooUPXR1d.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/4zqsViw2IRis_qMdYZObx7UZo7bzhEmOgF37YXaMpDMTaaUwHDcrWAfIvOm9KhuDH_ZBO3hOcxL1xWibSzM1Z_w3.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-72.userapi.com/s/v1/ig2/i1ixHJBjSUtNZRx4RIFMG-kY9DSdcj6tpfkAfCfSpFwWBLrNDMQBzehIZ6-oVfV5-8csA-UkqHRl03J9LqB9AwhP.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-9.userapi.com/s/v1/ig2/M5kooN0v3TZnIwKPuxZYC4OCEAVDo1H3t6VT_riw80JXmQfSUGJdECrOJxhM4Di0g7AC-a4yUoJ1od_sGvH5dsQY.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-6.userapi.com/s/v1/ig2/jxpRd3rPrvESiSSY5dZugXFxXz8hGSF5bjqg42uCQHuTcTtzuDg2LL-iN8OPR3L5izg2RFekGU_33uEzWyRHGPxb.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-35.userapi.com/s/v1/ig2/SyTUdCQ1dvpEt9VLKYchFoOG7FrHfI1MORccO4UI0Fr8j636n4GZNJ1KHuJzNirwpaVrgn2AZI3ax91O6wr-RfyG.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-71.userapi.com/s/v1/ig2/48MKrId19jT8Hr3xBUjhH8PRSO7mL-uGToQa4F9JDCkh2UVEADuOB4hRGL8175l5-fSHHzR7bZJIGTQypwoMBevt.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-71.userapi.com/s/v1/ig2/250ZrArhwSkzt2vKCMr4TB2VEalZLPOqem5aKnLLNGfwFA7v34ciSmxNfi3wDpGfjzBHQeZSZxSmdWTHyHu1C_6n.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-10.userapi.com/s/v1/ig2/3UIhDHk7MLuM3ln1ny6OynbRETljqJ-QlzDOsanoNB6ajQjuhHb-IniUhGQE3kJUf3iEgu2wtKt8oWH-kpLCZdQz.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-2.userapi.com/s/v1/ig2/3cvIGTsY4eOykBNasSwmTATAfoeg96hJ0Np9WA3Vo18c7bkAVxeYXNYhWWjaR5Vye340x8WWpxUuZOJiNR9zqWeM.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-44.userapi.com/s/v1/ig2/ojBGzoL7hWg17dmK8LFT5GMDSGzX1_Edaqc-yMHEMbJEtxMl0WFk3AtGsZMXjyE1pzRh5Mt8w7r9M3e32_ngCYs3.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-87.userapi.com/s/v1/ig2/3Ob18lVa2cvxkuXUEF_umU3mQ5281n9wTs5N8EtsrBPD-Ua2OIbU1sYue2kaSZ87eYkqG88iiNjL8OcSfZoS8MzS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-18.userapi.com/s/v1/ig2/SbZfGAJS4i3z3bbjT3dSeQTJUB-yB36dfuLOpcarPoUOTEdIkMrMsdvLE2OPbqqJXpOVH8s1JCnb5A8m00HUiGAS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-1.userapi.com/s/v1/ig2/sbWKQJFu7c3DDoe-g8g961G6kwaeTHeXMvnHcToDaL_tj_gQoZlqURrDQ72QAbhoZtVYPKu_ndCsPYjj4SR5u4AA.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-3.userapi.com/s/v1/ig2/c7SigaswQkfc2NqeBAbJ7rvPre1nUaSeuwgyaeifEPtDt1lXafT9aakiQZ3QAxP_VgqVYCSTL7kxCDTiHu9znIfr.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-23.userapi.com/s/v1/ig2/mcBwhUzli_cbV2HJIc3TmJUuJy1B3QS0o3__a2nM6hDICNUcorloRrd0odi9Cf6HtKVdcwlk86P9KzDAkIX_BlMq.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-19.userapi.com/s/v1/ig2/0G5EHw1pW1C-MJ_TIRD9kjo9lg7eV6o25F9Hs1CpJn5BNpQzkFomJ7PJlv6NN52_zK4FCdAdQss9cwpl3wFCPm_a.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-54.userapi.com/s/v1/ig2/MtVVPi6ZUe_d6wAx7D4CZw7QTpv8z9ptqtNKG92AouDEjcmfyV7y-eVkV2ugU1ZI8RY0PHtAKdTa_TfshDEUr1MO.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-77.userapi.com/s/v1/ig2/FcTO-iys3TX14iqxI1Odp6sMo0Jr4sfxa3u2oyjUvCD8DzuihVKBpwwv_qvP5gAskM8nYnsJiEfMFBXh1uc7uZ8u.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-21.userapi.com/s/v1/ig2/bGHzFsAGFPKUH8nHxfE-dMjGB6kyEeD_IEM8n6tV3WPGg-7Ve4LzNOmEQXBINiPeRztM7ToE5tb21DfJUBbUgqRF.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-21.userapi.com/s/v1/ig2/HwzRMX4fCEMwTj-iM4kRwwc7vGKp-E5VgazCbAt8bTxzWJ5Rsxws0fbkdSRTTuYtiIDuw2ZMSO-_CwnGpUHM63bK.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-34.userapi.com/s/v1/ig2/JLpAlf_iVoUl82-NSxsH9qjPUZpU6rllSY1bbQjG1zPa5VdtYmhMzX2NtvVILY9dL_71P-Um9A6AxRBkRBxzSMgx.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-5.userapi.com/s/v1/ig2/_gB8qjFbqpAA1-98f4Rm3TjUGefRXeWoLX44nWsUeReh_7uibnQcbMqwRs80KoI6Kun7LgbJQp_8dQLSbW6_j7z0.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-74.userapi.com/s/v1/ig2/xD3oxN9mHPtqXT1-ieduCLo-45l3xTRL3A6Ef5vK1RvkkuRZOdKAr53nL9l_qRGK2c4ECb7h5l4QwcWO86JbnkWi.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-49.userapi.com/s/v1/ig2/OEr6Yjzdhs6h5BTy91PRO5yuVwkwKTgQUY3ImxF9xpvKqBj6TANvRJFAXhIB2yR4bS4Dg7fBrAd29-YlrsVDiAaj.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-56.userapi.com/s/v1/ig2/NqXvPSrWnCjw1Z42gu3I28zpfVtY80OTo26lBwmyuXnRw2XsQsCYQlCU-9cm3bRlOVB8hgJie1ZK3Ixxju8iWKCK.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-13.userapi.com/s/v1/ig2/vSKtfpcfO42BuC-Ci6kWQh3IWtHSSZIn87oQ8UVZEJqSyy2IUnGQPkuP8mnC2M9ewkBOFTS3LYavUDIBlkVvokuV.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-39.userapi.com/s/v1/ig2/lX6XhlKYKxWVv5EY9kdHn6PIftJnqruMYSp1uG6Fz0EA_1hV2oy5HQ8valv_axBG2g05I5SZLWGCj4h7RHY3IY_i.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-49.userapi.com/s/v1/ig2/tjko5xX9zNSSk84twOAN1nKITKHi1DDfDY9elmOi12oVNdYvslNphFSVnrAxkffZAYc_a2Erqhm6XKxwQaigCBZS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-66.userapi.com/s/v1/ig2/GsM8XboGzlDFVfUQJZvMKNT70-88QcOevy_o8dUdktCiHppBDtjm7HS6DaWyR_MMUjl7WxF-c9YH9msH7ShUiVwF.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-85.userapi.com/s/v1/ig2/HG2XIkXscgBMt7aRkBEz-uzO6szQ25dsUE6gor5GwNULeiH_bJY_yqQi6aR8YC_vayJT54PMwOTxiJa3abjT7tJv.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-68.userapi.com/s/v1/ig2/MajD-n8QFqri4AqpKfaddhaVthoONkKKpGILP6UkVfORLCX_FPDL8G7IIZ-RFcv8GXed36qziW4e-khg6A1KGzwK.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-76.userapi.com/s/v1/ig2/jg54Khu4ec9IO8F8eKrGEMA-mWLZNq9WTJahd549B97hVKVr1AAjjCCEOAzFHdfcfaCIb0tyBk2bDluoGz5Vy-pH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-52.userapi.com/s/v1/ig2/jhrAWX8GYKmE-23ZYLHaxLFHoV-gbznS1iHyZaQoARaI4_E0Xbskoa5ujnBldiN55cs2XSZgBSrnoRzblQFFJXKc.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-77.userapi.com/s/v1/ig2/4GAZb3GIPSugRrrbFrLkNgBOCWRD0Uo-kDUFiOhGIO8Y0fHLlBKZVZfffdYHEDFmS8VBZnUsqyiQFyOfwxxqNhZO.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-78.userapi.com/s/v1/ig2/WixJQHOpQmoBWuwDiqwqICoHj8LWhZv36F3PYq3KvmQra9c8_QC2WjhBU9K2qL3b57ytx0wUXwVPaBIzlqEG1XTo.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/hRlzybRi_S_ovnlvZXZtHsK3s76-p3dCyLi5vAoxD5Dmpu7SAjZlxtmUVAS2c4pZ5w4Gwura16FYte0cS8JY0fcU.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/gOmhxLYsNBqS_MVMTWzIGzj7gS1DeHHj4xrvoknvD24mSeHj1BSl1GJFzeo-R3qgpNadsIv1_ZxHMkw3TpRqfA2k.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-7.userapi.com/s/v1/ig2/kB1IX3BxH4aehgTWd2EDukOsm-ZV-kgEaW0-4MF-lZTLMSHQUkHFw6rxKV8KdSiDCLpbkiOGhdTTBanjqnuLDVYe.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-79.userapi.com/s/v1/ig2/brjHscp4z9nv1G-RfMUUoos5WBnpYCz8fuvn0Pu486lHsJ4mVVOFrF5PbDt-IT_SB2NXwbSVYTmjEolKwB7lJ-NZ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/dQc1hqef2IIWMZqeJgXghs9_QZYALQNxHx10l3na5yhIFViCEGSYGxjWnSgnkR6NhOJeWlcC5Z1UC6Z7Zvp2wZ6j.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-44.userapi.com/s/v1/ig2/Iz1s_teDdBnwfWpAcFh3s0FdU3e3QtIPw3o5FksWTgwwVzgFP93txOrlMtlQbubqxtgcBagFMAomLKJ7jfauqVvN.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-82.userapi.com/s/v1/ig2/OBrz4g46iwrHYe3mT4_o-Ff8KY8RcFIOZiA0Wn-lCmo2-KUbY_sLRZbfRVmDlyM3jTUiGKITyWCkQmz7PMp6hFX1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-61.userapi.com/s/v1/ig2/L0q2GyDYEtFWKmfUzKMOJRFgjz2Ltfehh97ngdSXm5L97zi7MQ-4_dq14CugfJM2KtJTRNBo8dmlvhI3p0-j5_ny.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-56.userapi.com/s/v1/ig2/R1845nJSHdChjFhbSCFLfEQkjxa0lhlZ70upX11SjloQdTDCxDkPzoG8pf_HOhEBfvPKeqqlZxQpTMMNS9L2dIPi.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-29.userapi.com/s/v1/ig2/ldMNraFiwV0Pr-mHfH_uVs9in7us9pmyUIuArt6vW4cUspq6nsAQKG0VUNoX-fNV_prlRRkZioOavtpqM9jH19MI.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-87.userapi.com/s/v1/ig2/C6fbkuaIvZQlKmg2OLKJfb8fI8lWAhA1I098lP2590bPU4Q0tFXES85H-ylmbZY-ByPKBxmyKtkf-eH0YOlEp_jV.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-76.userapi.com/s/v1/ig2/0vfPEfMMQ5oE_KAfpDuFiE-M-6Ym3cTCWfWulsi0Wo7-0azvHFiEpRc19DnZShgVMRaLXsMgO5SpMMa5CyLw1rNz.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-12.userapi.com/s/v1/ig2/LjZfB0_r-0-nkQGH2PQVNLPnsDISaKs_s0U3s47Tg1Dt4aNsC9pHjjjGr2Z2JuM_S_Mj4NQXzouJ7xCZSem4frxe.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-59.userapi.com/s/v1/ig2/sY358WB5VSsBY9WYU-mVEEMzaJMiIu9_iTuEHyLTyBD6sAOmzPgC5hSDcuO1P1J4XyXn4QNppxBtRXEa3fc5DHzc.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-59.userapi.com/s/v1/ig2/S4A0zJpaZH7B1LfvkP09XBz5FiwdGnKlSePAuOsu3_6eUWNEft6gwLN8xrZzVAJ9HneMBp7pezUjTU2LYkmAUcP1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-54.userapi.com/s/v1/ig2/53RXRt5xEAnlTgALpmjlTfLRH1WoXA2hjjI1-jxRFZ62houmkCEJBw72DT0fTNhFjw3awadubu8emXv655555pYM.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-9.userapi.com/s/v1/ig2/xea75D32anYdiVMIHjE0FYNIp_FsawygePPZ8D2CQzL0O9PlaLWapasXsY4pMZhQ2VZ2NNvGHG18utmbMPOrO6fX.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-86.userapi.com/s/v1/ig2/BQckxPRucjw8j0kGXg9PnIixvFZL7r2WxZr3kz1nJv4ZWtdCcFFs61JYe8HTQgm7waGWNIlT_Uvz0uwvVR8sQpcY.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-47.userapi.com/s/v1/ig2/Vb7ea5823syIVWR6bT8tv0kQqIPoetbKGn2EBoUyisyo5nC4khWNN3HCi-X6W93eC-CetqqWUp40MFopr_zevp6r.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-1.userapi.com/s/v1/ig2/ua-0zsRy0MML3jxyfa4U1fv46a3BTM11jbRisfJkDMo1NkIxFbKGhsrdayjaWyszQQETO7fwHOJo48LC58tbbUx-.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-35.userapi.com/s/v1/ig2/9jWx8Hvu576YpMPgFdRvVpM0vxLnTM41N-h2LpTLdkDtszg0rBnSOm-cxNswcHXxJJSTT0NzIgy5w3CT7qbe9tQj.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-20.userapi.com/s/v1/ig2/eZGvKCyI8tPZZE5npGEvWg3hhHogHQzRrOKOaHJl4EcOTgF1PpzRChLslCPK_lBPcfPrKVAAgbnZ4Igo9XgckfQn.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-17.userapi.com/s/v1/ig2/e24FyxNRe4GtlIGTh5kNsLwpeht71d0CyPySFfqCJ8TPTg4gcrxp5fRdV09VI8bunoscnisanQ679QRX023YQ2VG.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-24.userapi.com/s/v1/ig2/iaej1bCWMTJoLPEXNaXKkc2Kb7w6ahHJ7vNGFRU-dRP3ZQgmFPAPyj2xC15bbjaiMEOJpErdtI5izWP5ShZ1ASSN.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-77.userapi.com/s/v1/ig2/YBL7DarF-Jt5r98FQ3GPErs2Hz3isGjaACwd5qBX7dlIx5xBqO4lFh6ASUZWZ4HdizH0PqzqgSE3uy3e3bJS4_XE.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-16.userapi.com/s/v1/ig2/5LM3u1rgYPcs9mG8cG2STARJzj6-U4WrW-cKmrNuEnQo-qMaEA3CVayvxEjYvCivSiuDviT-G5MUHuEwuxGUPxfd.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-86.userapi.com/s/v1/ig2/_Ns6pmuoLhnlI_dOieaUq8jF-1po4lKe-j-Ue2jSeDcVut9mQmyjgU59rPpU2Ed7vjBuk5qeEQeKbjRxRXbzDZS0.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-55.userapi.com/s/v1/ig2/5UgKUiK0PZFrqbBNiGDiO5sWH5jYeIgg3LMmvIJWJAgi-EaXp38Ni08jv5U1j4Vl45PwTR87uxi7xyQbwbwQBKEh.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-42.userapi.com/s/v1/ig2/D64_-RjhxIJ5yTsnaShG5X6eso9EzJDRt1_FkPN5oovN6imsB_Zyz61Fykr-GAX7CdFRPCeC-hrkeuj1p1OfCuc1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-57.userapi.com/s/v1/ig2/7RNjfOJIhqsyuCDUsSdzkaYBvsDOQvAKlOdwaPUnjj2HaZiOVI4C_5buGccIY3fPVg71ttoHikmJz40qorY_7ENX.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-36.userapi.com/s/v1/ig2/Xqfi5N-ckR4tYD5Qck7wVZhAtHWjllLhVuzHgxS1mwYb40YacQROl8hZ3N_-fcPb4G1_PwTpqRbTgsSXm4nDyWBF.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-59.userapi.com/s/v1/ig2/g5M583rEUfR944qqhN2H-TDQZI6bzrsvOH1uSJoFmZVtM-cyVC6AH60cng9SkSI7OzLKU-mzO-12XKEyJDQjzGUd.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-29.userapi.com/s/v1/ig2/6ASgZ8vMYG3Ief_YADDHeXNE7CxaNhH9OCdGiE5_0GzhbHZsc_MQaoW53a1aGepYCVfLIcuzrkuuxoUcEa1T-uiv.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-37.userapi.com/s/v1/ig2/WEFeCnFIqC_YHRsMANWato-ctMAx9JNnVjA1cvCpbUb9CILCAHOyi8OEGLZXFwaozQbAt-FEt2v4xRl0MURoMh3J.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-76.userapi.com/s/v1/ig2/MlBWYH8bngIjwhgSDOPzn7iz73JeIY5zNENzkjfnjb-2CbOqo1BpBNEw2OjLnhXjr69-ZxLknqKEgBJgZ1Kq_6CL.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-64.userapi.com/s/v1/ig2/N3hrvLy6bFMTxC8i_AEzD-vvUp-olWfY1Yj_0uuR6rfQv_A1-8jXGWOtVa-kZlfPSCEwcLq8j3biBUNld_nPeY56.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-84.userapi.com/s/v1/ig2/1YXO0DR6lmz-kEqQL2-RKhWBXZgmttWoj13qo7nJVP2G5KN_dvZSSNZksI1Xqlw5KStwVZ4GGpd2lMqZVUUiNXDZ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-65.userapi.com/s/v1/ig2/nipdG80TDkh_0GEktozVQHp9zElq5lUOeaQBh1cVvbqrchrI4uvHu4Vv3cbX9YapnzffAEuIDaYvyekGDa0kH0MM.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-64.userapi.com/s/v1/ig2/GxzVWuOpr4N4FqGfYUwNDe6_aH2-Jc_U__-e8YfJJOWJWydDf5PNH2UbQzweSGXQrO9ayl48olo-aJHJYhIRCiOq.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-77.userapi.com/s/v1/ig2/9DcIL1OHKAuyUfjLzCaynRvzLIR_kPs53m1PeCs5xAqP67BC-iT7CfF6nZFxPghTgSxrLiiF9g_cc1mw5MBNL0Zh.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-56.userapi.com/s/v1/ig2/TRTLdgvmfrS6xHXJ9UKeVUqr4M416SUi9s58Kh-OkwLJFWyPSy_stmC75MC1l1Vmjsf4_6V-B2doO7ojCJX3wIG1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-83.userapi.com/s/v1/ig2/7M6q7lXH3DSlCNjugAslquI6H0jwrrfaZoIPng8rRG9DdRSD7rKDg0NLQu8jNrEOqOE6d2pazvISNZDi6e5fCJAz.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-2.userapi.com/s/v1/ig2/SfSARLObDWxu6Hat6gcfF-RSdxWdpbwG4vJpBcWsmyzq8UlACGx3lLWtjG5UZusGt6mRtaogNInlLGjEe5-8lYn-.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-76.userapi.com/s/v1/ig2/w8bRpJ6m0BSwv2dGyfnSo_f6jwg1fUor-Xl3NiBcJga04Klby9Cbz9rIjpeinxOLobyOXPTJP4LC4k9Wqm988lif.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-12.userapi.com/s/v1/ig2/wifLDuT5xvF98o8AgmNZqAjyglZ7YWN7cVNN9f2dJ_o_cgkkepQ5h_ZacfRsGeX5epPOHDEg_zasNorgjrM40W7P.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-1.userapi.com/s/v1/ig2/8jhpBC0o9MPOlCY4T_26-5awlKg9msketTN50OLVgvPWUKx1s6bxlnfO3gmlrIlMpfO_7sT1cgnOCzFb4L52fOf3.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-35.userapi.com/s/v1/ig2/iSvVMzOI2f-I7B5uae_Uil3YjIrIECHUHvN7M27zWNgqmH6YZh5h8_jAosMhljgptEjg5Zm2eYxGhk7EqAGg2od7.jpg?quality=95&as=32x9,48x13,72x20,108x30,160x45,240x67,360x100,480x134,540x150,640x178,720x201,1080x301,1280x356,1440x401,2560x713&from=bu&cs=1080x0"
        ]
    },

    {
        id: 3,
        title: "11.03.2026 Весенняя фантазия",

        cover: "images/events4.jpg",

        photos: [
            "https://sun9-65.userapi.com/s/v1/ig2/a-bR1O3FX5esODQOEY1g_UxvzMJ_8JBy0hqAIplssI_cXi8c4FuFoea-YLubBx0W3kakbTreoDXYQ_zJCe2mjShA.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-79.userapi.com/s/v1/ig2/TnWR3gLhtYHzpcvnIBXhoHdMFWpliZkfnxsq84U-4-OPGHMPjRVENxbe32t3PVFB3h1p4EnxBW_QpmEXukWiX9hc.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-24.userapi.com/s/v1/ig2/4hT7gIIPf03pMESDyE8rH2nV6IBP_GQWbStYq-KQgqxgtXIy8MiGKhH1xyL0deEwOHD-obsQz-bq2niViLXSAz44.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-76.userapi.com/s/v1/ig2/45Ed1mosLiM2zvZJP89ag3hCU3w59zfabubFdFOSk35EVue25uBNzeOUCe_qBFiF1Ph6mo-6UpT0D0p5nj-mAqBx.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-33.userapi.com/s/v1/ig2/vc_C_27-hVemJTW1bOKLLAb995lZA_UXmwB3PY3L8hlBQZeoiEMeedOV9Vgcd7Ood2REQ_CUhJNFMbNZMVLSbFFE.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-66.userapi.com/s/v1/ig2/jL09o-39Q2auKtsAPwQ7upAyj6G1NproHudOKSaMGFxtfSYyYaT0TBSYqDms4OFGMvq1byhIY90XyUkSaOjFmBee.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-32.userapi.com/s/v1/ig2/s6w--Ipq5NWjqRNAPfLMo9vcpOydMobPHYuiCuQdhsyFhv41yPL-tS-aihCnC-3zUysdjpbVfsm1gXAsXCkyA95D.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-69.userapi.com/s/v1/ig2/RJHfSfYIAEV97s0xye0ZhFrYdRAUba431oistOe7ulHEIMlgaSyrsJU4PXFDQ5-FAS9ItvMcv6nqdMF4hOSAZx7Q.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-5.userapi.com/s/v1/ig2/aF10mrLi21GLMR3rb3SbxigrtZxM60PBHwiNNIyGHO61b8ehNfZK5rO_K-uzqtz9mGd3gJ2xYSrhTszW3Czy6osw.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-18.userapi.com/s/v1/ig2/o2nwY06tnJCKRyqj0-D_wEtCNkdL_4CU7yTVZRcmkHfcEdHwbYgf81O1vM_xNivGqiL4d7J2hfjg2taBVPRTXrEe.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-24.userapi.com/s/v1/ig2/CdnosJ5iNBbXXRsOFw2dTX191AQFXkUpOfhCIp9Wr1rXcr4xRPtn0VTB24dM2--cXFGBXy1wl91Je0uVpmM5Va9o.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-33.userapi.com/s/v1/ig2/Q8jxTYafaQTJol2iNADEwE7vF-UV7U5v9-rcHPDA4uCOAocihllgiWTUz5KnjaRDosNgXu5tNxjI_wkrl3rFoPJr.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-74.userapi.com/s/v1/ig2/F0_WuOTeM1e_c9H0YR0GXS8VAfF8GzTPSCB2U_f5kfQOMab3CY5NN2gPmc-8a-FprdhNuC4Ll1EaAPTB2Xv7_Qjn.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-12.userapi.com/s/v1/ig2/HUBdwuiTQandoA--zF4LR993ad3BdrZ-QmMQQ7QnSqnIOLFMeeNF7gj5-aLzMsuWMUOGkdud4-GRUic6bZJwTXwc.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-13.userapi.com/s/v1/ig2/odCO1R_SR_xQ-nIQtzrN1CphL0qducXb5dRbsZStu_CdHB8ji3dt4s4D0G8s799i4_tv8Utmk7pL9vPb9HqFtSZ6.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-73.userapi.com/s/v1/ig2/-j0u5m1-E66Knj7eCOIFZFc1VwHyj7DOU7a53CLocUVx4op1LDoSwJT2crfcMiA-ZIZ2_0hJte39bVlfN_INs6BR.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-7.userapi.com/s/v1/ig2/J-r0wzusXAFFRGGtr7Ab_fIwc4A-K_Rx-fMabWjOlPX38lXKxe4psblJGVj3oVAynQgsCpyKLED5wCEp5AKiBbI2.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-39.userapi.com/s/v1/ig2/UNRf-CzCi4FlwpWumOq95sJFWu9ZyY2uA7Nge4CRIbZ9u1e1Cq6s3sqRNF_UMGM_OncEtQ3k0bCRV4KqAM6BLmSQ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-70.userapi.com/s/v1/ig2/HRk_q0NmZydrIwBp6BN9mhrN2Ii5zSksB6eAt4_Wzfthdpis1y3ZT2QX9X6zPgwtOb84wFjZyNWkXFyPTpQ672XK.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-84.userapi.com/s/v1/ig2/gi-43dejQH0yUOzBbBEwDnk6ZfCD458WCACMUqr3ekIaHpWEnFhEypLQpz2rgU6NDmwt95IeUBvD1M7mgpAghUVH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-75.userapi.com/s/v1/ig2/RI_FW2prpFbwdkT-YUAP8FEJI0hUVhC6txtaHhgdD16uayz9ePbOTLR04lSogriaKFvhkoUYeDDfnNL_LUSlMs6f.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-26.userapi.com/s/v1/ig2/Bm1yfnI9C2Hk_CJVQU4Ejg63lD3BTzXmzD-mP4Cjbv0QOktTcs-adfGIWGcmz1PK2ntfX_bmYnlSqKkk9o--H-9l.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-78.userapi.com/s/v1/ig2/LGF1zBzNNddj2DPJTpIsPgTDkjjRAG35DsERlFFODoOLRinVG8zxlw_MIHMvxxDD9UTN_woqUA3pWOvCgqhmj8ZP.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-41.userapi.com/s/v1/ig2/8AUpFvPp3NgLud_rfL2QW9ZCbyoBGmggvclAiHocc_LPthcTbGZaAEm5rF_SeWjhVUohmIkH7hEjoaTHMfiOlHc0.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-78.userapi.com/s/v1/ig2/uPQFy-EuLMvmmuvkHJt4NaBNk9OsPnWL8pYBAGkOtycnuZhgO-ScoKqFY5N0Dm-oe2aS74CEx7mIH5mmIODuYv17.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-85.userapi.com/s/v1/ig2/xZ-znG8epoQ2GoPYMC5Fkt1SgOHx9qVh1tO-hPtlsEZHLK8Zji0lAtOjvlW8FAFPG1_3_O6IDNVVLEeyO6B1N2bX.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-8.userapi.com/s/v1/ig2/TH2CkYUWe8WQ3wKANgS1-GarguN7MiiLLAy8hyYxP7MVP0ukZkg40njAN12YVyzVwD1W36nHkiJnr_TJGImbdiE5.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-32.userapi.com/s/v1/ig2/_WFDxHfsfFkY_QyPqw-RX0FRCJgCVBWoMVNSCRY-bB98ltNkfC4o7rr7kOxFJpc92YgaUfVECu7wPoQbOOhlpwwa.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-43.userapi.com/s/v1/ig2/3n9APMzM2Uhq79yckuvfRpOkBYY-OrK0X-UWyzBwqeMmS7CHcISG0EQE2JdbJvSPKBD-BjvyKrbINLkpKhOiGgnI.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-44.userapi.com/s/v1/ig2/Ni55-E5zBJvChFYbKVKItwRIU4I-qN81IIOop6Iv-L6BfOaEMowRjicoz5u2-BnZIXZlYFBvMPJvhe-TV2aUXJse.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-16.userapi.com/s/v1/ig2/4Oqu4RXz9nQazkr-K4LJmpXL-FwwZE6Iycm9a-Hrh_viS_qKXe9ehqptLV3k5vdjeEv5PmKMuL3HQKvCsiCyP3cy.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-21.userapi.com/s/v1/ig2/eFrV-cmFxWPsifEApH8iK5l8BoMJ2b97AWBZ9j-J38DulOSktGF3R77lVFm8A8ONtyHDwot8T1w_5pCkyhP0w_Dv.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-27.userapi.com/s/v1/ig2/NJAyrQ8eTvJ_ZDIISZE2dHmjvr9b6W4wyl4dKsTkXq559LHr1PSje2pDqREo1HWsvjXbOg2twCHFnGBIWgYVG6B0.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-63.userapi.com/s/v1/ig2/3EPL3jXO4whcyHoY-ISOICzVIZiLKQlIUs8mH0vMLbLGZuW2PFxdyz_qax1Qjy_S89nn5p0texdQIpD_TfJtiIuO.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-80.userapi.com/s/v1/ig2/DaSXwB7-zC6-38U1yd43MiCDK93JfoJDuEGrPgXm3cmHftu0IofeK2DIZCMz3djM143U3FKF9xK51Kx1racFKsBO.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-4.userapi.com/s/v1/ig2/r3XeI93H9U1gnmiQCCG7KYcIIj-KmnTxBLsi1e0HHWyLqsZSo9995Y59pRgbSL5wVHhs4hZHUrRcHdb9aYQ7iuRo.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-3.userapi.com/s/v1/ig2/TMF5hWxJKwAlaUD0UOJw0r8rl0ddEhWR9cxelUVUP7SWyIc4wWn2aBUGW7--wSCEsp1FQITNiD4I7ulHOIeXSvfD.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-70.userapi.com/s/v1/ig2/FqDLex3uQWrwauwD5Dn4OhNuE290gueAc1MyIB4pVXABUbDXuJr9Wo2HvYusvs_2pGiS5Prga0skTGk_V9CviCab.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-44.userapi.com/s/v1/ig2/aSvgZHXQ_mgfm60sYyrhSSUy3FcvF3u7gWzxmtuRahbW2-X038OGdtdSDR1Zw3AHso4MviD8yLsVuQG8DtPHy3as.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-42.userapi.com/s/v1/ig2/FAk3qcIO4s_xiMd3ZDCOb6jM47A7ftHjK4g9kOBPCyWDY4ONxlwiTGTv83ptAQGLpdyFL2dYMO43QzbjMJSXO3hz.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-71.userapi.com/s/v1/ig2/jWDUZOg2-CVM9BW3r2xgpEt4fBJD2nzNGOYL1u82afUAnjpz_nvyHkoYwO2GRgQ8NWtk4M7Y6X6VXjxA_rx7dK7A.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-56.userapi.com/s/v1/ig2/x4A76Qxf2u_uVg-cXGz2uXbgBRYG1QJSxNliEy5OEN6xX9fukkKI3eAO_h5EpRQluP64NlsmemIOEBXVWYUTHBFL.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-73.userapi.com/s/v1/ig2/pQFehcngGoyk5vp4mBgax-wO50ZnRwwFBJ__vdeuuamFn1jj4l3bmsCE1GVlwvNVJI19L-LFpQfrmHSWUAcee5ph.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-37.userapi.com/s/v1/ig2/7pBal_DO35ftEWwqE4IElmw6P-HRXbn9wnB5Zr0dh3EIwJuW7OthtuwcwpaYX-LmLDYtystvBx0mTnYsEmrsME_D.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-18.userapi.com/s/v1/ig2/3A999GwhEHGnntW8U9iiLZKIBsoMrt7ZALMTQ3m8x4-1t8cAgHWHFHCFvl5tpfAXXUXQPnZVbeDK14EJjPBg8t3m.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-46.userapi.com/s/v1/ig2/L3QYl73MFlB6FkwQ1GdVco5be1Vw8gdTONCxt8LIx-RTw-zJY_f0yvphRCDM0WxylMnDXslYAKKhqBmcX-eyX81q.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-10.userapi.com/s/v1/ig2/md-xqDsmzHd81OICN5xhs46iX_XL53qUdSDGi3ObfFx2VBJ0ex2ROTGloZAl1mexBq4SMg_-BVaEpJ99WN2P19GI.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-76.userapi.com/s/v1/ig2/A0a9zbY_A0tu3umtLDUg7qRxA11sx3Wdu5V5Q8dwS_ths6sPN7QGDjqQwAnfci6jFjwx8Gdsq2dVny2NPRwgrMB9.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-24.userapi.com/s/v1/ig2/GIDYSnn31xXf4hyYeeaVOP6fERAQgqhTOyMQGObbd0Gse5004Mxyb_io7fJpvZbUfVap4kVoaJxN6UqSong_ZaEh.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-82.userapi.com/s/v1/ig2/3tLwMNznvAEXgXMJ5LBJNz6O3h9qWsbU1Ob3AVs1KpWp7viNHJbZjLq5ymm8aHrYKgxGbrsBcL_8M4aLZ-JdPu-e.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-37.userapi.com/s/v1/ig2/lvACy22b4ZL-LoWyBqXJ_tlkhMxMnuW2fo7olybvWTpn06YgIMppNNo_shS8orjSc3Hx_gAp1q5_MZ8l5J8QgoQr.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-88.userapi.com/s/v1/ig2/l2p_-6spwkV9iDsG-87xc74Nb99xG5L9DzSRNz3JsNUVj7rPctC2_xbWZUkNKFAkfiOJpPLcm4gkYa7IZ19MZXP2.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-25.userapi.com/s/v1/ig2/JzDp_yRAjkJZyjGA2KcHy-4Fle8udRxqWySlFWDIeXV1qFer7RyX-sMhODL7OY6YQ8LKQHFLc59ZC_VUxp_V8x39.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-54.userapi.com/s/v1/ig2/kNyxxafmc8GosSzgfVldFQNqzM8rNj4ohHnA28ppDe9RO5OnUOG0OhyT4pJ_6D8KlWT9rCpNSUiRLFm_YNp_qmWP.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-73.userapi.com/s/v1/ig2/WOD3zIRBtA3q2q4XeGathhXC0QmvjUYakjCyX7r__RZE6CTII_KEX60_29UslFU6Xc5vkp1GTNdmW8UOYkOt5bVA.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-9.userapi.com/s/v1/ig2/HccibRajmkZQvXYa0vpPMhk-Aeeg81duKK-IfrpdVcNmq0K2ZKGY1iWckU-oBZ-Srz0V2IVwKOHc4OjM7-Kai3C1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-64.userapi.com/s/v1/ig2/WA9fnZ7H3-2GvCPDmMBbuP8Il4ai6EQyV2DSFbWetJBhr1DyB8cdU3L42e9ti0MxMpLMcMyhKBtHzk2wxAomdof7.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-78.userapi.com/s/v1/ig2/PewPN5oxXXgQyw-6gZcCpr-YFKVoQNMuNqQDEmV0gH4D2t3EkmM0JqJ5CTw6lON6SgaOTksv_bIp2kyPx2P7foms.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-22.userapi.com/s/v1/ig2/IE4vQ_-zSBrVF1XNJ1Jytnyh7nvV_vBFjjO7V_wP04WeUFI9xehH8v_Dd4B9YCVd32iLVQPwpJGyRy4lgXOrbUN1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-82.userapi.com/s/v1/ig2/kxGduX84sQVq3hAOM3e3eIGQa8PRjsLOVHiYcjbcBfuq4U8xyKCCEbLqIjpw8o6RnQZ4h3FSmprskHqGD-Je6QKd.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-75.userapi.com/s/v1/ig2/lrt4pqOPAigBRvwHUEEuPufuGRgALeOd8cj_rGH2ruwNZI6D78fjkB90XoY5YHQ7bnjZRketoQjMxZgVklZCHSAI.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-78.userapi.com/s/v1/ig2/c9EyOgEOUpFVVzXhMt_aHR_6v-rJWbWOEcS5vAi40ePLAVbwMnFv_T9ejX3KUhVpD2DbaiZdm3Z1_4mb45DYyTtO.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-74.userapi.com/s/v1/ig2/ApjarQigJqddBV53YLH9KQ5CfpM-EwUVVkQSLuprgzuoG2hHpbPLPYLWEnZXSwIolddomd_TqsLrlBMQwsk9B8xO.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-52.userapi.com/s/v1/ig2/ZfbCrHPB2eM25fk0ZrOBbfig8V0McS5pmst66XYIe1wXMy_dtCf_wCn9T6G_F9PPlQTX5Qc8cZhwV_tQDAHcJfgR.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-60.userapi.com/s/v1/ig2/jX0Kl_X1UTUXs9uGuN6OlBjI0d2Y0rdf8I1Xk9p3CviMH3xMEosSYvK9WG31DIVkVdYZ3DRqoP8n7Lz7nZe6chCH.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-18.userapi.com/s/v1/ig2/mid5wv_PHSNfzHQ6zdFY_QHJ1HlFvmeGrUvTENlQQeFQ9g9zf0wuLZaSokYa4xW3cOAAdW2iOvPadzo0MDW7pBPU.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-83.userapi.com/s/v1/ig2/IYl0glGgSM5ilUcXOJthQuJwcSBuXfnDH5nH2rhXYvYg33_jfG0jq8yHdbDqBPbGfH23XVkJByUuuLSao8CNw75p.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-58.userapi.com/s/v1/ig2/16DRD3y_8CTYpNBzbPd0_jpCkSGJUaSwhK9ryQxnz6PSIf3j63yZc5r9ooFoJE9SA1hN1ez3dP24WqhAl3fGBwi2.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-83.userapi.com/s/v1/ig2/RZPNuuaCgos5Aw2Aj2nAaG_aMqW6p_zI3dZNmskjNbkVOb4XZEWN_4lTuxtoOf_QZ8Gnj9thnNnmzbfXxgZsA-fx.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-62.userapi.com/s/v1/ig2/hLYcAeBlpl2tUHzsvxhN-U1Oz2OwMxqEMDMrCd8OXGqf0MF4WWR6bfbhCD99K89KF5PB6AgO3RYFiAJgr1F-LQMS.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-59.userapi.com/s/v1/ig2/2ChLceTGK_rLcWaQNn54t2RAoS8Hc7TGL_NLaKDtjTWtotWbkoNgneRRuwnvH7pTlL05qypHt3Y1mUypHFl8QNRW.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-34.userapi.com/s/v1/ig2/0FQak7cuIW48H5aD1UDINyJGFKn9YbmL5x3gR2NCUFrmmVJvLxsjnnxIIcwY-WUzWnrXNrAXLIuUs_OvfJSGowKw.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-78.userapi.com/s/v1/ig2/Kz1NPkApLlKUCuT7RF0dUZkDp9EnT-5CINtHTwl9FCzYvCmKHF5-372OPCoVhaK9zNU7Bboy9J4I7vvlzomwyCVj.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-28.userapi.com/s/v1/ig2/pJy2dLlP_yWuWQ1QQg6hZNhTWHJHt6t2-rEG7DER74MyypDz0wHpmQJ5DpvGZmA4MHlsyFFOvL0-4SVOxSdw2AX3.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-84.userapi.com/s/v1/ig2/nQLr65H2Zj2vxF9vEthKeP1EZCcgX65IJCcpcscdxRDT5Ez1f4Q_85U2uTWqsVJks_-YG3qoiVpHMfJTINowlCd1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-18.userapi.com/s/v1/ig2/ta4V04tSsFg4orYdiJWlGVe7tjHriGLscgMf_FjC4gCThPR49gMuk1JK7SsTcjlwTwPk5tP8yEdqrfIHNB5mtQ_1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-29.userapi.com/s/v1/ig2/kupnfGuBoTPqhaevoQbEnzWAgEICwyi6UTjQBcXj3dZ3HLxiskjLiwfILzNkY23WaZ02pYVRe8QkF2yc_akPxNLD.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-40.userapi.com/s/v1/ig2/YvQubPhQl_pMYpWABb51D8uXVRbcmbvSP73h9C-Zfe7CkMz9kDBHX4d8RD50F9nsG1ZzazZrI59XrPTnvHRbmbeZ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-88.userapi.com/s/v1/ig2/Nhmv2H-HdxIZHtcJNBzbHc8M0an2tKGr3rgIRxzjxLwwSkzhesDSs9zteYW-K7p5YLg9nPxFQFaOkrWBbSg83tFG.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-10.userapi.com/s/v1/ig2/KnyoWKsBIDxAN_vDvf-mQVbw85-uDMeFhVtPGvnYnomTpVw5AKbtcvMvI1Wgy_Z3eRcWYCAYy10jT88MnMxjRKFM.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-38.userapi.com/s/v1/ig2/meMyJegIFJdf3IQX3QgM3mmdLyWKJiu7SDF550_-OChOLgdaqOx8TBwPcp764yI1EJzSqpvXsgB-uwXbwNLeqUrg.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-87.userapi.com/s/v1/ig2/tYPpRoIXYGbJdzdMdlISDi0oIWsAydC0cOtQvjoi25ssqx-VIuSKzUKU2a4YfoZytEdl5yxXEvUNAo_jn--fykWa.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-1.userapi.com/s/v1/ig2/QL7vP9cc3PO38BPF_p1zhfs_xEJgudC5QhOeIKZJGnrCZ9ChW9FE9W4AttuISTRjw-S6vTBfSvDKc4ez36Vz4Tu1.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-17.userapi.com/s/v1/ig2/IOXEIPHutliFSV-q8XgteyrjuAgIaad1RPKDq6BOvGFCbJz5MlnNOXcW0GEJPVeV7B9AarpWXRXm8hetpkz8XlaJ.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-38.userapi.com/s/v1/ig2/Nl6nKEyE24Q0Vh6QnWcknw3EbAQndD4N216_qzuUE8oP722TIntZAH2GP-OdtxX6qB1KfRHys-RQqrctExEqL9_Z.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-16.userapi.com/s/v1/ig2/qIF0dkh_0GsxiRBg1bWuQ5K2oAZchvMJdRMPGvYe2xpFFcLq0Pbe-ou4p2x5wUcZzc-vT-knR-JtHNJhDoA_aX65.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0",
            "https://sun9-23.userapi.com/s/v1/ig2/Omm7IxoHVtXy1681Z921J1HR8YdTnPsE6QZDy34kxRX0j8PlcwZ_zl3U__VoonMCcpY6Wq1DYJpajnEXctIQBmnE.jpg?quality=95&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x427,720x480,1080x720,1280x853,1440x960,2100x1400&from=bu&cs=1080x0"
        ]
    }
];

const gallery =
document.querySelector('.albums-grid');

if(gallery){
albums.forEach(album => {

    gallery.innerHTML += `
        <div class="album-card"
             data-id="${album.id}">

            <img src="${album.cover}">

            <h3>${album.title}</h3>

            <p>
                Фотографий:
                ${album.photos.length}
            </p>

        </div>
    `;
});
}
document.addEventListener(
'click',
event => {

    const card =
    event.target.closest('.album-card');

    if(!card) return;

    const id =
    Number(card.dataset.id);

    const album =
    albums.find(
        a => a.id === id
    );

    openSlider(album);

});

const modal =
document.getElementById('galleryModal');

const sliderImage =
document.getElementById('sliderImage');

const nextBtn =
document.querySelector('.next-btn');

const prevBtn =
document.querySelector('.prev-btn');

const closeBtn =
document.querySelector('.close-btn');

let currentAlbum = [];
let currentPhoto = 0;

function openSlider(album){

    currentAlbum = album;
    currentPhoto = 0;

    sliderImage.src =
    album.photos[currentPhoto];

    modal.classList.add('active');
}

if(nextBtn){
    nextBtn.onclick = () => {

        currentPhoto++;

        if(
            currentPhoto >=
            currentAlbum.photos.length
        ){
            currentPhoto = 0;
        }

        sliderImage.src =
        currentAlbum.photos[currentPhoto];
    };
}

if(prevBtn){
prevBtn.onclick = () => {

    currentPhoto--;

    if(currentPhoto < 0){
        currentPhoto =
        currentAlbum.photos.length - 1;
    }

    sliderImage.src =
    currentAlbum.photos[currentPhoto];
};
}

if(modal){
modal.addEventListener('click', (event) => {

    if(event.target === modal){

        modal.classList.remove('active');

    }

});
}


const form = document.getElementById('contactForm');

if (form) {

    form.addEventListener('submit', function (event) {

        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        const status = document.getElementById('formStatus');

        if (name === '' || phone === '' || message === '') {

            status.textContent = 'Заполните все поля';
            status.style.color = 'red';

            return;
        }

        status.textContent = 'Ваше сообщение успешно отправлено';
        status.style.color = 'green';

        form.reset();

    });

}

