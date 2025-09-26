// chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//     if (message.type === "startSelection") {
//       if (document.getElementById("selectionOverlay")) {
//         console.log("Selection already started.");
//         sendResponse({ status: "already_running" });
//         return;
//       }
  
//       startSelection();
//       sendResponse({ status: "selection_started" });
//     }
//   });
  
//   function startSelection() {
//     const overlay = document.createElement("div");
//     overlay.id = "selectionOverlay";
//     overlay.style.position = "fixed";
//     overlay.style.top = "0";
//     overlay.style.left = "0";
//     overlay.style.width = "100%";
//     overlay.style.height = "100%";
//     overlay.style.cursor = "crosshair";
//     overlay.style.zIndex = "9999";
//     overlay.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
//     document.body.appendChild(overlay);
  
//     let startX, startY, selectionBox;
  
//     overlay.addEventListener("mousedown", (e) => {
//       startX = e.clientX + window.scrollX; // Document-based X
//       startY = e.clientY + window.scrollY; // Document-based Y
  
//       selectionBox = document.createElement("div");
//       selectionBox.style.position = "absolute";
//       selectionBox.style.border = "2px dashed #fff";
//       selectionBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
//       selectionBox.style.left = `${startX}px`;
//       selectionBox.style.top = `${startY}px`;
//       selectionBox.style.zIndex = "10000";
  
//       document.body.appendChild(selectionBox);
  
//       function onMouseMove(event) {
//         const currentX = event.clientX + window.scrollX; // Document-based X
//         const currentY = event.clientY + window.scrollY; // Document-based Y
  
//         const width = currentX - startX;
//         const height = currentY - startY;
  
//         // Update selection box dimensions
//         selectionBox.style.left = `${Math.min(startX, currentX)}px`;
//         selectionBox.style.top = `${Math.min(startY, currentY)}px`;
//         selectionBox.style.width = `${Math.abs(width)}px`;
//         selectionBox.style.height = `${Math.abs(height)}px`;
//       }
  
//       function onMouseUp() {
//         document.removeEventListener("mousemove", onMouseMove);
//         document.removeEventListener("mouseup", onMouseUp);
  
//         const rect = {
//           left: Math.min(startX, startX + selectionBox.offsetWidth),
//           top: Math.min(startY, startY + selectionBox.offsetHeight),
//           width: selectionBox.offsetWidth,
//           height: selectionBox.offsetHeight,
//         };
  
//         // Pass the proper document-relative rect
//         captureScreenshot(rect);
  
//         // Cleanup
//         overlay.remove();
//         selectionBox.remove();
//       }
  
//       document.addEventListener("mousemove", onMouseMove);
//       document.addEventListener("mouseup", onMouseUp);
//     });
//   }
  
//   function captureScreenshot(rect) {
//     html2canvas(document.body, {
//       scrollX: window.scrollX,
//       scrollY: window.scrollY,
//       useCORS: true,
//     }).then((canvas) => {
//       const croppedCanvas = document.createElement("canvas");
//       const ctx = croppedCanvas.getContext("2d");
  
//       const pixelRatio = window.devicePixelRatio || 1;
  
//       // Account for scroll position
//       const left = Math.round(rect.left * pixelRatio);
//       const top = Math.round(rect.top * pixelRatio);
//       const width = Math.round(rect.width * pixelRatio);
//       const height = Math.round(rect.height * pixelRatio);
  
//       croppedCanvas.width = width;
//       croppedCanvas.height = height;
  
//       ctx.drawImage(canvas, left, top, width, height, 0, 0, width, height);
  
//       croppedCanvas.toBlob((blob) => {
//         const reader = new FileReader();
//         reader.onload = () => {
//           chrome.runtime.sendMessage({
//             type: "showPopupWithScreenshot",
//             dataURL: reader.result,
//           });
//         };
//         reader.readAsDataURL(blob);
//       });
//     });
//   }



// ----------------------------------------------------

// chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//   if (message.type === "startSelection") {
//     if (document.getElementById("selectionOverlay")) {
//       console.log("Selection already started.");
//       sendResponse({ status: "already_running" });
//       return;
//     }

//     startSelection();
//     sendResponse({ status: "selection_started" });
//   }
// });

// function startSelection() {
//   const overlay = document.createElement("div");
//   overlay.id = "selectionOverlay";
//   overlay.style.position = "fixed";
//   overlay.style.top = "0";
//   overlay.style.left = "0";
//   overlay.style.width = "100%";
//   overlay.style.height = "100%";
//   overlay.style.cursor = "crosshair";
//   overlay.style.zIndex = "9999";
//   overlay.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
//   document.body.appendChild(overlay);

//   let startX, startY, selectionBox;

//   overlay.addEventListener("mousedown", (e) => {
//     startX = e.clientX + window.scrollX; // Document-based X
//     startY = e.clientY + window.scrollY; // Document-based Y

//     selectionBox = document.createElement("div");
//     selectionBox.style.position = "absolute";
//     selectionBox.style.border = "2px dashed #fff";
//     selectionBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
//     selectionBox.style.left = `${startX}px`;
//     selectionBox.style.top = `${startY}px`;
//     selectionBox.style.zIndex = "10000";

//     document.body.appendChild(selectionBox);

//     function onMouseMove(event) {
//       const currentX = event.clientX + window.scrollX; // Document-based X
//       const currentY = event.clientY + window.scrollY; // Document-based Y

//       const width = currentX - startX;
//       const height = currentY - startY;

//       // Update selection box dimensions
//       selectionBox.style.left = `${Math.min(startX, currentX)}px`;
//       selectionBox.style.top = `${Math.min(startY, currentY)}px`;
//       selectionBox.style.width = `${Math.abs(width)}px`;
//       selectionBox.style.height = `${Math.abs(height)}px`;
//     }

//     function onMouseUp() {
//       document.removeEventListener("mousemove", onMouseMove);
//       document.removeEventListener("mouseup", onMouseUp);

//       const rect = {
//         left: Math.min(startX, startX + selectionBox.offsetWidth),
//         top: Math.min(startY, startY + selectionBox.offsetHeight),
//         width: selectionBox.offsetWidth,
//         height: selectionBox.offsetHeight,
//       };

//       // Pass the proper document-relative rect
//       captureScreenshot(rect);

//       // Cleanup
//       overlay.remove();
//       selectionBox.remove();
//     }

//     document.addEventListener("mousemove", onMouseMove);
//     document.addEventListener("mouseup", onMouseUp);
//   });
// }

// function captureScreenshot(rect) {
//   // Use chrome.tabs.captureVisibleTab to capture the visible tab
//   chrome.runtime.sendMessage(
//     { type: "captureVisibleTab" },
//     (dataUrl) => {
//       if (chrome.runtime.lastError) {
//         console.error(chrome.runtime.lastError);
//         return;
//       }

//       // Crop the captured image to the selected area
//       const img = new Image();
//       img.src = dataUrl;
//       img.onload = () => {
//         const canvas = document.createElement("canvas");
//         const ctx = canvas.getContext("2d");

//         // Set canvas dimensions to the selected area
//         canvas.width = rect.width;
//         canvas.height = rect.height;

//         // Draw the cropped portion of the image onto the canvas
//         ctx.drawImage(
//           img,
//           rect.left,
//           rect.top,
//           rect.width,
//           rect.height,
//           0,
//           0,
//           rect.width,
//           rect.height
//         );

//         // Convert the canvas to a data URL
//         const croppedDataUrl = canvas.toDataURL("image/png");

//         // Send the cropped image to the background script
//         chrome.runtime.sendMessage({
//           type: "showPopupWithScreenshot",
//           dataURL: croppedDataUrl,
//         });
//       };
//     }
//   );
// }

// ---------------------------------

// chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//   if (message.type === "startSelection") {
//     if (document.getElementById("selectionOverlay")) {
//       console.log("Selection already started.");
//       sendResponse({ status: "already_running" });
//       return;
//     }

//     startSelection();
//     sendResponse({ status: "selection_started" });
//   }
// });

// function startSelection() {
//   const overlay = document.createElement("div");
//   overlay.id = "selectionOverlay";
//   overlay.style.position = "fixed";
//   overlay.style.top = "0";
//   overlay.style.left = "0";
//   overlay.style.width = "100%";
//   overlay.style.height = "100%";
//   overlay.style.cursor = "crosshair";
//   overlay.style.zIndex = "9999";
//   overlay.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
//   document.body.appendChild(overlay);

//   let startX, startY, selectionBox;

//   overlay.addEventListener("mousedown", (e) => {
//     startX = e.clientX + window.scrollX; // Document-based X
//     startY = e.clientY + window.scrollY; // Document-based Y

//     selectionBox = document.createElement("div");
//     selectionBox.style.position = "absolute";
//     selectionBox.style.border = "2px dashed #fff";
//     selectionBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
//     selectionBox.style.left = `${startX}px`;
//     selectionBox.style.top = `${startY}px`;
//     selectionBox.style.zIndex = "10000";

//     document.body.appendChild(selectionBox);

//     function onMouseMove(event) {
//       const currentX = event.clientX + window.scrollX; // Document-based X
//       const currentY = event.clientY + window.scrollY; // Document-based Y

//       const width = currentX - startX;
//       const height = currentY - startY;

//       // Update selection box dimensions
//       selectionBox.style.left = `${Math.min(startX, currentX)}px`;
//       selectionBox.style.top = `${Math.min(startY, currentY)}px`;
//       selectionBox.style.width = `${Math.abs(width)}px`;
//       selectionBox.style.height = `${Math.abs(height)}px`;
//     }

//     function onMouseUp() {
//       document.removeEventListener("mousemove", onMouseMove);
//       document.removeEventListener("mouseup", onMouseUp);

//       const rect = {
//         left: Math.min(startX, startX + selectionBox.offsetWidth),
//         top: Math.min(startY, startY + selectionBox.offsetHeight),
//         width: selectionBox.offsetWidth,
//         height: selectionBox.offsetHeight,
//       };

//       // Pass the proper document-relative rect
//       captureScreenshot(rect);

//       // Cleanup
//       overlay.remove();
//       selectionBox.remove();
//     }

//     document.addEventListener("mousemove", onMouseMove);
//     document.addEventListener("mouseup", onMouseUp);
//   });
// }

// function captureScreenshot(rect) {
//   html2canvas(document.body, {
//     scrollX: window.scrollX,
//     scrollY: window.scrollY,
//     useCORS: true,
//   }).then((canvas) => {
//     const croppedCanvas = document.createElement("canvas");
//     const ctx = croppedCanvas.getContext("2d");

//     const pixelRatio = window.devicePixelRatio || 1;

//     // Account for scroll position
//     const left = Math.round(rect.left * pixelRatio);
//     const top = Math.round(rect.top * pixelRatio);
//     const width = Math.round(rect.width * pixelRatio);
//     const height = Math.round(rect.height * pixelRatio);

//     croppedCanvas.width = width;
//     croppedCanvas.height = height;

//     ctx.drawImage(canvas, left, top, width, height, 0, 0, width, height);

//     croppedCanvas.toBlob((blob) => {
//       const reader = new FileReader();
//       reader.onload = () => {
//         chrome.runtime.sendMessage({
//           type: "showPopupWithScreenshot",
//           dataURL: reader.result,
//         });
//       };
//       reader.readAsDataURL(blob);
//     });
//   });
// }


// ----------------------------------------

// document.addEventListener("DOMContentLoaded", () => {
//   const screenshotButton = document.getElementById("screenshotButton");

//   screenshotButton.addEventListener("click", () => {
//       chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
//           if (tabs.length > 0) {
//               chrome.tabs.sendMessage(
//                   tabs[0].id,
//                   { type: "startSelection" },
//                   (response) => {
//                       if (chrome.runtime.lastError) {
//                           // If content script is not yet injected
//                           chrome.scripting.executeScript(
//                               {
//                                   target: { tabId: tabs[0].id },
//                                   files: ["content.js"],
//                               },
//                               () => {
//                                   if (chrome.runtime.lastError) {
//                                       console.error(
//                                           "Error injecting script:",
//                                           chrome.runtime.lastError
//                                       );
//                                   } else {
//                                       console.log("Content script injected!");
//                                   }
//                               }
//                           );
//                       } else {
//                           console.log("Selection started:", response);
//                       }
//                   }
//               );
//           } else {
//               console.error("No active tab found!");
//           }
//       });
//   });
// });

// function startSelection() {
//   const overlay = document.createElement("div");
//   overlay.id = "selectionOverlay";
//   overlay.style.position = "fixed";
//   overlay.style.top = "0";
//   overlay.style.left = "0";
//   overlay.style.width = "100%";
//   overlay.style.height = "100%";
//   overlay.style.cursor = "crosshair";
//   overlay.style.zIndex = "9999";
//   overlay.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
//   document.body.appendChild(overlay);

//   let startX, startY, selectionBox;

//   overlay.addEventListener("mousedown", (e) => {
//       startX = e.clientX + window.scrollX; // Document-based X
//       startY = e.clientY + window.scrollY; // Document-based Y

//       selectionBox = document.createElement("div");
//       selectionBox.style.position = "absolute";
//       selectionBox.style.border = "2px dashed #fff";
//       selectionBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
//       selectionBox.style.left = `${startX}px`;
//       selectionBox.style.top = `${startY}px`;
//       selectionBox.style.zIndex = "10000";

//       document.body.appendChild(selectionBox);

//       function onMouseMove(event) {
//           const currentX = event.clientX + window.scrollX; // Document-based X
//           const currentY = event.clientY + window.scrollY; // Document-based Y

//           const width = currentX - startX;
//           const height = currentY - startY;

//           // Update selection box dimensions
//           selectionBox.style.left = `${Math.min(startX, currentX)}px`;
//           selectionBox.style.top = `${Math.min(startY, currentY)}px`;
//           selectionBox.style.width = `${Math.abs(width)}px`;
//           selectionBox.style.height = `${Math.abs(height)}px`;
//       }

//       function onMouseUp() {
//           document.removeEventListener("mousemove", onMouseMove);
//           document.removeEventListener("mouseup", onMouseUp);

//           const rect = {
//               left: Math.min(startX, startX + selectionBox.offsetWidth),
//               top: Math.min(startY, startY + selectionBox.offsetHeight),
//               width: selectionBox.offsetWidth,
//               height: selectionBox.offsetHeight,
//           };

//           // Pass the proper document-relative rect
//           captureScreenshot(rect);

//           // Cleanup
//           overlay.remove();
//           selectionBox.remove();
//       }

//       document.addEventListener("mousemove", onMouseMove);
//       document.addEventListener("mouseup", onMouseUp);
//   });
// }

// function captureScreenshot(rect) {
//   html2canvas(document.body, {
//       scrollX: window.scrollX,
//       scrollY: window.scrollY,
//       useCORS: true,
//       letterRendering: true, // Ensure text is rendered correctly
//   }).then((canvas) => {
//       const croppedCanvas = document.createElement("canvas");
//       const ctx = croppedCanvas.getContext("2d");

//       const pixelRatio = window.devicePixelRatio || 1;

//       // Account for scroll position
//       const left = Math.round(rect.left * pixelRatio);
//       const top = Math.round(rect.top * pixelRatio);
//       const width = Math.round(rect.width * pixelRatio);
//       const height = Math.round(rect.height * pixelRatio);

//       croppedCanvas.width = width;
//       croppedCanvas.height = height;

//       ctx.drawImage(canvas, left, top, width, height, 0, 0, width, height);

//       croppedCanvas.toBlob((blob) => {
//           const reader = new FileReader();
//           reader.onload = () => {
//               chrome.runtime.sendMessage({
//                   type: "showPopupWithScreenshot",
//                   dataURL: reader.result,
//               });
//           };
//           reader.readAsDataURL(blob);
//       });
//   });
// }

// -------------------------------------------

// chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//   if (message.type === "startSelection") {
//     if (document.getElementById("selectionOverlay")) {
//       console.log("Selection already started.");
//       sendResponse({ status: "already_running" });
//       return;
//     }

//     startSelection();
//     sendResponse({ status: "selection_started" });
//   }
// });

// function startSelection() {
//   const overlay = document.createElement("div");
//   overlay.id = "selectionOverlay";
//   overlay.style.position = "fixed";
//   overlay.style.top = "0";
//   overlay.style.left = "0";
//   overlay.style.width = "100%";
//   overlay.style.height = "100%";
//   overlay.style.cursor = "crosshair";
//   overlay.style.zIndex = "9999";
//   overlay.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
//   document.body.appendChild(overlay);

//   let startX, startY, selectionBox;

//   overlay.addEventListener("mousedown", (e) => {
//     startX = e.clientX + window.scrollX; // Document-based X
//     startY = e.clientY + window.scrollY; // Document-based Y

//     selectionBox = document.createElement("div");
//     selectionBox.style.position = "absolute";
//     selectionBox.style.border = "2px dashed #fff";
//     selectionBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
//     selectionBox.style.left = `${startX}px`;
//     selectionBox.style.top = `${startY}px`;
//     selectionBox.style.zIndex = "10000";

//     document.body.appendChild(selectionBox);

//     function onMouseMove(event) {
//       const currentX = event.clientX + window.scrollX; // Document-based X
//       const currentY = event.clientY + window.scrollY; // Document-based Y

//       const width = currentX - startX;
//       const height = currentY - startY;

//       // Update selection box dimensions
//       selectionBox.style.left = `${Math.min(startX, currentX)}px`;
//       selectionBox.style.top = `${Math.min(startY, currentY)}px`;
//       selectionBox.style.width = `${Math.abs(width)}px`;
//       selectionBox.style.height = `${Math.abs(height)}px`;
//     }

//     function onMouseUp() {
//       document.removeEventListener("mousemove", onMouseMove);
//       document.removeEventListener("mouseup", onMouseUp);

//       const rect = {
//         left: Math.min(startX, startX + selectionBox.offsetWidth),
//         top: Math.min(startY, startY + selectionBox.offsetHeight),
//         width: selectionBox.offsetWidth,
//         height: selectionBox.offsetHeight,
//       };

//       // Pass the proper document-relative rect
//       captureScreenshot(rect);

//       // Cleanup
//       overlay.remove();
//       selectionBox.remove();
//     }

//     document.addEventListener("mousemove", onMouseMove);
//     document.addEventListener("mouseup", onMouseUp);
//   });
// }

// function fixTextRenderingIssues() {
//   document.querySelectorAll("*").forEach((el) => {
//       el.style.textRendering = "geometricPrecision"; // Improves text spacing
//       el.style.letterSpacing = "0"; // Prevents unexpected spacing
//       el.style.fontSmoothing = "antialiased"; // Helps improve clarity
//   });
// }


// function captureScreenshot(rect) {
//   // Ensure all web fonts are fully loaded before capturing
//   document.fonts.ready.then(() => {
//       html2canvas(document.body, {
//           scrollX: window.scrollX,
//           scrollY: window.scrollY,
//           useCORS: true, // Ensures images are captured correctly
//           allowTaint: true, // Allows cross-origin images
//           scale: window.devicePixelRatio || 1, // Ensures high-DPI accuracy
//           backgroundColor: null, // Keeps transparency
//       }).then((canvas) => {
//           const croppedCanvas = document.createElement("canvas");
//           const ctx = croppedCanvas.getContext("2d");

//           const pixelRatio = window.devicePixelRatio || 1;

//           // Ensure accurate cropping with scaling
//           const left = Math.round(rect.left * pixelRatio);
//           const top = Math.round(rect.top * pixelRatio);
//           const width = Math.round(rect.width * pixelRatio);
//           const height = Math.round(rect.height * pixelRatio);

//           croppedCanvas.width = width;
//           croppedCanvas.height = height;

//           ctx.imageSmoothingEnabled = true; // Improves text rendering quality
//           ctx.drawImage(canvas, left, top, width, height, 0, 0, width, height);

//           croppedCanvas.toBlob((blob) => {
//               const reader = new FileReader();
//               reader.onload = () => {
//                   chrome.runtime.sendMessage({
//                       type: "showPopupWithScreenshot",
//                       dataURL: reader.result,
//                   });
//               };
//               reader.readAsDataURL(blob);
//           });
//       });
//   });
// }


// ------------------------------------------


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "startSelection") {
    if (document.getElementById("selectionOverlay")) {
      console.log("Selection already started.");
      sendResponse({ status: "already_running" });
      return;
    }

    startSelection();
    sendResponse({ status: "selection_started" });
  }
});

function startSelection() {
  const overlay = document.createElement("div");
  overlay.id = "selectionOverlay";
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.cursor = "crosshair";
  overlay.style.zIndex = "9999";
  overlay.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
  document.body.appendChild(overlay);

  let startX, startY, selectionBox;

  overlay.addEventListener("mousedown", (e) => {
    startX = e.clientX + window.scrollX; // Document-based X
    startY = e.clientY + window.scrollY; // Document-based Y

    selectionBox = document.createElement("div");
    selectionBox.style.position = "absolute";
    selectionBox.style.border = "2px dashed #fff";
    selectionBox.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
    selectionBox.style.left = `${startX}px`;
    selectionBox.style.top = `${startY}px`;
    selectionBox.style.zIndex = "10000";

    document.body.appendChild(selectionBox);

    function onMouseMove(event) {
      const currentX = event.clientX + window.scrollX; // Document-based X
      const currentY = event.clientY + window.scrollY; // Document-based Y

      const width = currentX - startX;
      const height = currentY - startY;

      // Update selection box dimensions
      selectionBox.style.left = `${Math.min(startX, currentX)}px`;
      selectionBox.style.top = `${Math.min(startY, currentY)}px`;
      selectionBox.style.width = `${Math.abs(width)}px`;
      selectionBox.style.height = `${Math.abs(height)}px`;
    }

    function onMouseUp() {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);

      const rect = {
        left: Math.min(startX, startX + selectionBox.offsetWidth),
        top: Math.min(startY, startY + selectionBox.offsetHeight),
        width: selectionBox.offsetWidth,
        height: selectionBox.offsetHeight,
      };

      // Pass the proper document-relative rect
      captureScreenshot(rect);

      // Cleanup
      overlay.remove();
      selectionBox.remove();
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });
}

function captureScreenshot(rect) {
  setTimeout(() => {
      html2canvas(document.body, {
          scrollX: window.scrollX,
          scrollY: window.scrollY,
          useCORS: true
      }).then((canvas) => {
          const croppedCanvas = document.createElement("canvas");
          const ctx = croppedCanvas.getContext("2d");
          const pixelRatio = window.devicePixelRatio || 1;

          // Convert selection rect to device pixels
          const left = Math.round(rect.left * pixelRatio);
          const top = Math.round(rect.top * pixelRatio);
          const width = Math.round(rect.width * pixelRatio);
          const height = Math.round(rect.height * pixelRatio);

          // Ensure the cropped canvas is the right size
          croppedCanvas.width = width;
          croppedCanvas.height = height;

          // Draw the selection from the full screenshot
          ctx.drawImage(canvas, left, top, width, height, 0, 0, width, height);

          croppedCanvas.toBlob((blob) => {
              const reader = new FileReader();
              reader.onload = () => {
                  chrome.runtime.sendMessage({
                      type: "showPopupWithScreenshot",
                      dataURL: reader.result,
                  });
              };
              reader.readAsDataURL(blob);
          });
      });
  }, 100); // Small delay to ensure proper rendering
}


