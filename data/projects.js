/* ============================ DATA ============================ */
var PROJECTS=[
  {
    id:"file-aggregator",
    name:"File Aggregator",
    accent:"#ffb84d",
    accent2:"#ffdc8a",
    tags:[{de:"Windows",en:"Windows"},{de:"Werkzeug",en:"Tool"},{de:"Auf Anfrage",en:"On request"}],
    file:"https://luport.de/file-aggregator/",
    thumb:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMjcwIiB3aWR0aD0iNDgwIiBoZWlnaHQ9IjI3MCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJJbGx1c3RyYXRpb24gZWluZXMgRm9ydHNjaHJpdHRzZGlhbG9ncyI+CjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iYmciIGN4PSI1MCUiIGN5PSI0MCUiIHI9IjgwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzI2MWEwYSIvPjxzdG9wIG9mZnNldD0iNTUlIiBzdG9wLWNvbG9yPSIjMTQwZTA1Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDQwNjBhIi8+PC9yYWRpYWxHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJmIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMCI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmYjg0ZCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmZGM4YSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPgo8cmVjdCB3aWR0aD0iNDgwIiBoZWlnaHQ9IjI3MCIgZmlsbD0idXJsKCNiZykiLz4KPGcgZm9udC1mYW1pbHk9InVpLW1vbm9zcGFjZSxNZW5sbyxDb25zb2xhcyxtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTEiPgo8cmVjdCB4PSI3MCIgeT0iNjIiIHdpZHRoPSIzNDAiIGhlaWdodD0iMTUwIiByeD0iOCIgZmlsbD0iIzBiMGUxNiIgc3Ryb2tlPSIjZmZiODRkIiBzdHJva2Utb3BhY2l0eT0iLjYiIHN0cm9rZS13aWR0aD0iMS41Ii8+CjxyZWN0IHg9IjcwIiB5PSI2MiIgd2lkdGg9IjM0MCIgaGVpZ2h0PSIyNCIgcng9IjgiIGZpbGw9IiNmZmI4NGQiIGZpbGwtb3BhY2l0eT0iLjE0Ii8+PHRleHQgeD0iODQiIHk9Ijc4IiBmaWxsPSIjZmZkYzhhIj5GaWxlIEFnZ3JlZ2F0b3I8L3RleHQ+CjxyZWN0IHg9IjkwIiB5PSIxMDAiIHdpZHRoPSIyMzAiIGhlaWdodD0iMTgiIHJ4PSIzIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmI4NGQiIHN0cm9rZS1vcGFjaXR5PSIuNSIvPjxyZWN0IHg9IjMzMCIgeT0iMTAwIiB3aWR0aD0iNjIiIGhlaWdodD0iMTgiIHJ4PSIzIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmI4NGQiIHN0cm9rZS1vcGFjaXR5PSIuNSIvPgo8cmVjdCB4PSI5MCIgeT0iMTI2IiB3aWR0aD0iMjMwIiBoZWlnaHQ9IjE4IiByeD0iMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZiODRkIiBzdHJva2Utb3BhY2l0eT0iLjUiLz48cmVjdCB4PSIzMzAiIHk9IjEyNiIgd2lkdGg9IjYyIiBoZWlnaHQ9IjE4IiByeD0iMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZiODRkIiBzdHJva2Utb3BhY2l0eT0iLjUiLz4KPHJlY3QgeD0iOTAiIHk9IjE1OCIgd2lkdGg9IjMwMiIgaGVpZ2h0PSIyMCIgcng9IjMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYjg0ZCIgc3Ryb2tlLW9wYWNpdHk9Ii42Ii8+PHJlY3QgeD0iOTEiIHk9IjE1OSIgd2lkdGg9IjE4NyIgaGVpZ2h0PSIxOCIgcng9IjIiIGZpbGw9InVybCgjZikiIGZpbGwtb3BhY2l0eT0iLjg1Ii8+Cjx0ZXh0IHg9IjI0MSIgeT0iMTcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjMDUwNjBhIiBmb250LXdlaWdodD0iNzAwIj42MiU8L3RleHQ+Cjx0ZXh0IHg9IjkwIiB5PSIxOTgiIGZpbGw9IiM3ZThhOTciPktvcGllcmUgRGF0ZWkgMzEgdm9uIDUwIOKApjwvdGV4dD4KPHRleHQgeD0iMjQiIHk9IjM2IiBmaWxsPSIjZmZkYzhhIiBmb250LXNpemU9IjExIiBsZXR0ZXItc3BhY2luZz0iNCIgb3BhY2l0eT0iLjg1Ij5GSUxFIEFHR1JFR0FUT1I8L3RleHQ+Cjx0ZXh0IHg9IjMzMCIgeT0iMjUwIiBmaWxsPSIjNGE1NTYyIiBmb250LXNpemU9IjEwIiBsZXR0ZXItc3BhY2luZz0iMiI+Ly8gaWxsdXN0cmF0aW9uPC90ZXh0PjwvZz48L3N2Zz4=",
    alt:{
      de:"Illustration eines Fortschrittsdialogs mit Fortschrittsbalken",
      en:"Illustration of a progress dialog with a progress bar"
    },
    desc:{
      de:"Dateien aus Unterordnern zusammenkopieren: kleines Windows-Werkzeug mit Fortschrittsbalken, Abbruch und Abschlussbericht.",
      en:"Copy files from subfolders together: a small Windows tool with a progress bar, cancel and a final report."
    }
  },
  {
    id:"yakup",
    name:"Yakup \u2013 Schmerzfrei durch Bewegung",
    accent:"#6ee07a",
    accent2:"#b8f5bf",
    tags:[{de:"Website",en:"Website"},{de:"Kundenprojekt",en:"Client project"},"HTML/CSS"],
    file:"https://luport.de/yakup-referenz/",
    thumb:"media/yakup.webp",
    alt:{
      de:"Startbereich der Website von Yakup Filiz mit Überschrift und Terminbutton",
      en:"Start section of Yakup Filiz's website with headline and appointment button"
    },
    desc:{
      de:"Website f\u00fcr das Bewegungs- und Mobilit\u00e4tscoaching von Yakup Filiz: schneller One-Pager mit Terminbuchung, ohne Build-Schritt.",
      en:"Website for Yakup Filiz's movement and mobility coaching: a fast one-pager with appointment booking, no build step."
    }
  },
  {
    id:"unfallzentrale",
    name:"Unfallzentrale \u2013 Instagram-Kit",
    accent:"#2ea3f2",
    accent2:"#9fd6fb",
    tags:[{de:"Instagram",en:"Instagram"},{de:"Kundenprojekt",en:"Client project"},"ChatGPT"],
    file:"https://luport.de/unfallzentrale-referenz/",
    thumb:"media/unfallzentrale.webp",
    alt:{
      de:"Drei Stilreferenzen für Instagram-Beiträge in Blau und Weiß zum Thema Wildwechsel",
      en:"Three blue and white style references for Instagram posts about deer crossing"
    },
    desc:{
      de:"Instagram im Wochentakt: Ein Kit für ChatGPT erstellt jede Woche drei recherchierte Varianten und veröffentlicht die freigegebene über Metricool.",
      en:"Instagram on a weekly cycle: a kit for ChatGPT creates three researched variants each week and publishes the approved one via Metricool."
    }
  }
];
