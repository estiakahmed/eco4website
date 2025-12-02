// main.js - Updated and fixed version of your script
document.addEventListener("DOMContentLoaded", function() {
  // ---- URL params ----
  const urlParams = new URLSearchParams(window.location.search || '');
  const source = urlParams.get('source') || 'defaultSource';
  const c1 = urlParams.get('c1') || 'defaultC1';
  console.log('URL params -> source:', source, 'c1:', c1);

  // ---- Elements ----
  const homepagepostcodeEl = document.getElementById('homepagepostcode');
  const homepageposterror = document.querySelector('.homepagepostcodeerror');
  const homepagesubmit = document.getElementById('homepagesubmit');

  const options = document.querySelectorAll('input[name="home_owner_status"]');
  const optionsboileryear = document.querySelectorAll('input[name="boiler_year"]');
  const benefitSelect = document.getElementById("benefit-select");
  const boilerSelect = document.getElementById("boiler-select");
  const boilerUse = document.getElementById("boiler-use-gas");
  const popup = document.getElementById("eligibility-popup");
  const closeBtn = document.getElementById("close-popup");
  const popupTitle = document.getElementById("popup-title");
  const popupMessage = document.getElementById("popup-message");

  const questions = document.querySelector(".questions");
  const question1 = document.querySelector(".questions1");
  const questions2 = document.querySelector(".questions2");
  const question3 = document.querySelector(".question3");
  const contactinfoform = document.querySelector(".contactinfoform");

  const allSections = [questions, question1, questions2, question3, contactinfoform];
  const sections = [
    questions,
    question1,
    questions2,
    question3,
    contactinfoform
  ];

  function hideAll() {
    sections.forEach(el => { if (el) el.style.display = "none"; });
  }

  function showAll() {
    sections.forEach(el => { if (el) el.style.display = "block"; });
  }

  // === Home owner checks that show popup and hide sections ===
  if (options) {
    options.forEach(option => {
      option.addEventListener("change", function() {
        const val = this.value;
        if (val === "council_house" || val === "private_tenant") {
          popupTitle.textContent = "🚨 Eligibility Check Failed";
          popupMessage.textContent = "Sorry, you are only eligible for the ECO4 scheme if you are a Homeowner.";
          if (popup) popup.classList.remove("hidden");
          hideAll();
        } else {
          showAll();
        }
      });
    });
  }

  if (optionsboileryear) {
    optionsboileryear.forEach(option => {
      option.addEventListener("change", function() {
        const val = this.value;
        // Original code treated "No" as not eligible — keep that behaviour
        if (val === "No") {
          popupTitle.textContent = "🚨 Eligibility Check Failed";
          popupMessage.textContent = "Only boilers that are around 20 years old or older may qualify for the ECO4 grant.";
          if (popup) popup.classList.remove("hidden");
          if (contactinfoform) contactinfoform.style.display = "none";
        } else {
          showAll();
        }
      });
    });
  }

  // Benefits select
  if (benefitSelect) {
    benefitSelect.addEventListener("change", function() {
      if (this.value === "Not Sure" || this.value === "Select your Benefits") {
        popupTitle.textContent = "🚨 Eligibility Check Failed";
        popupMessage.textContent = "Sorry, to qualify for the ECO4 scheme, you must be receiving one of the eligible benefits.";
        if (popup) popup.classList.remove("hidden");
        const secondquestioncondition = [ question1, questions2, question3, contactinfoform];
        secondquestioncondition.forEach(el => { if (el) el.style.display = "none"; });
      } else {
        showAll();
      }
    });
  }

  // Boiler type
  if (boilerSelect) {
    boilerSelect.addEventListener("change", function() {
      if (this.value === "Combi Boiler - (No Tank Attached)") {
        popupTitle.textContent = "🚨 Eligibility Check Failed";
        popupMessage.textContent = "Sorry, combi boilers are not eligible under the ECO4 scheme because they are already highly efficient.";
        if (popup) popup.classList.remove("hidden");
        const thirdconditionquestion = [ questions2, question3, contactinfoform];
        thirdconditionquestion.forEach(el => { if (el) el.style.display = "none"; });
      } else {
        showAll();
      }
    });
  }

  // Boiler fuel
  if (boilerUse) {
    boilerUse.addEventListener("change", function() {
      if (this.value !== "Mains Gas") {
        popupTitle.textContent = "🚨 Eligibility Check Failed";
        popupMessage.textContent = "Sorry, the ECO4 scheme primarily supports mains gas boilers. Your fuel type is not eligible.";
        if (popup) popup.classList.remove("hidden");
        const forthquestioncondition = [ question3, contactinfoform];
        forthquestioncondition.forEach(el => { if (el) el.style.display = "none"; });
      } else {
        showAll();
      }
    });
  }

  // Close popup button
  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (popup) popup.classList.add("hidden");
    });
  }

  // ---- Homepage postcode submit (capture value at click time) ----
if (homepagesubmit) {
  homepagesubmit.addEventListener("click", (e) => {
    e.preventDefault();

    const homepagepostcode = (homepagepostcodeEl && homepagepostcodeEl.value)
      ? homepagepostcodeEl.value.trim()
      : "";
    let isfalse = false;

    if (homepagepostcode === "") {
      if (homepageposterror) homepageposterror.innerText = "Please enter a postcode";
      isfalse = true;
    } else if (!valid_postcode(homepagepostcode)) {
      homepageposterror.innerText = "Please enter a valid UK postcode";
      isfalse = true;
    } else {
      homepageposterror.innerText = "";
      isfalse = false;
    }

    if (!isfalse) {

      // Get current URL params
      const currentParams = new URLSearchParams(window.location.search);

      // Add postcode WITHOUT encoding — URLSearchParams handles it
      currentParams.set("postcode", homepagepostcode);

      // Redirect with final params
      window.location.href = `form.html?${currentParams.toString()}`;
    }
  });
}




  // ---- Form validation & submit ----
  const submitbtn = document.querySelector('.submit-btn');
  const homeownererror = document.querySelector('.homeownererror');
  const radioOptions = document.querySelectorAll('input[name="home_owner_status"]');
  const yearOptions = document.querySelectorAll('input[name="boiler_year"]');
  const benefiterror = document.querySelector('.benefiterror');
  const boilertype_error = document.querySelector('.boilertypeerror');
  const boilerusegas_error = document.querySelector('.boilerusegaserror');
  const year_error = document.querySelector('.year_error');

  // clear errors on change
  if (radioOptions) radioOptions.forEach(option => option.addEventListener('change', () => { if (homeownererror) homeownererror.style.display = 'none'; }));
  if (yearOptions) yearOptions.forEach(option => option.addEventListener('change', () => { if (year_error) year_error.style.display = 'none'; }));
  if (benefitSelect) benefitSelect.addEventListener('change', () => { if (benefiterror) benefiterror.style.display = 'none'; });
  if (boilerSelect) boilerSelect.addEventListener('change', () => { if (boilertype_error) boilertype_error.style.display = 'none'; });
  if (boilerUse) boilerUse.addEventListener('change', () => { if (boilerusegas_error) boilerusegas_error.style.display = 'none'; });

  // ---- Phone validation function (async) ----
     async function isValidPhone(phoneNumber) {
  if (phoneNumber.slice(0, 3) === "+44") {
    phoneNumber = phoneNumber.replace("+44", "0");
  }

  let api_key = "e85a586bb27e1330b8e7467a73ce2b2e";
  let url = `https://monetise.leadbyte.co.uk/restapi/v1.2/validate/mobile?key=${api_key}&value=${phoneNumber}`;

  let [response, error] = await corsRequest(url, { method: "GET" });
  if (error) {
    console.error("Error validating phone number:", error);
    return false;
  }

  console.log(response);
  return response?.status?.toLowerCase() === "valid";
}

  // ---- Utility: postcode validator ----
  function valid_postcode(postcode) {
    if (!postcode) return false;
    postcode = postcode.trim().toUpperCase();
    var regex = /^(([GIR] ?0AA)|((([A-Z][0-9]{1,2})|(([A-Z][A-HK-Y][0-9]{1,2})|(([A-Z][0-9][A-Z])|([A-Z][A-HK-Y][0-9]?[A-Z])))) ?[0-9][A-Z]{2}))$/i;
    return regex.test(postcode);
  }
let ipaddress = "";

fetch("https://api.ipify.org?format=json")
  .then((response) => response.json())
  .then((data) => {
    ipaddress = data.ip;
    console.log(ipaddress);
  })
  .catch((error) => {
    console.log("Error:", error);
  });
  // ---- Submit handler ----
  if (submitbtn) {
    submitbtn.addEventListener('click', async (e) => {
      e.preventDefault();

      let isError = false; // Track if any validation fails
      let firstErrorElement = null; // For smooth scroll to first error

      // ===== Homeowner validation =====
      const selectedOptionEl = document.querySelector('input[name="home_owner_status"]:checked');
      const boileryearoptionEl = document.querySelector('input[name="boiler_year"]:checked');

      if (!selectedOptionEl) {
        if (homeownererror) {
          homeownererror.style.display = 'block';
          homeownererror.innerText = "Please select an option.";
        }
        if (!isError) firstErrorElement = homeownererror;
        isError = true;
      } else {
        if (homeownererror) homeownererror.style.display = 'none';
      }

      if (!boileryearoptionEl) {
        if (year_error) {
          year_error.style.display = 'block';
          year_error.innerText = "Please select an option.";
        }
        if (!isError) firstErrorElement = year_error;
        isError = true;
      } else {
        if (year_error) year_error.style.display = 'none';
      }

      // ===== Benefit validation =====
      const benefitVal = benefitSelect ? benefitSelect.value.trim() : "";
      if (benefitVal === "Select your Benefits" || benefitVal === "" || benefitVal === "Not Sure") {
        if (benefiterror) {
          benefiterror.style.display = 'block';
          benefiterror.innerText = "Please select an option.";
        }
        if (!isError) firstErrorElement = benefiterror;
        isError = true;
      } else {
        if (benefiterror) benefiterror.style.display = 'none';
      }

      // ===== Boiler Type validation =====
      const boilerType = boilerSelect ? boilerSelect.value.trim() : "";
      if (!boilerType || boilerType === "Select your Boiler Type") {
        if (boilertype_error) {
          boilertype_error.style.display = 'block';
          boilertype_error.innerText = "Please select an option.";
        }
        if (!isError) firstErrorElement = boilertype_error;
        isError = true;
      } else {
        if (boilertype_error) boilertype_error.style.display = 'none';
      }

      // ===== Boiler Fuel validation =====
      const boilerFuel = boilerUse ? boilerUse.value.trim() : "";
      if (!boilerFuel || boilerFuel === "Select your Fuel") {
        if (boilerusegas_error) {
          boilerusegas_error.style.display = 'block';
          boilerusegas_error.innerText = "Please select an option.";
        }
        if (!isError) firstErrorElement = boilerusegas_error;
        isError = true;
      } else {
        if (boilerusegas_error) boilerusegas_error.style.display = 'none';
      }

      // ===== Input fields =====
      const nameEl = document.getElementById('name');
      const emailEl = document.getElementById('email');
      const phoneEl = document.getElementById('phone');
      const postcodeEl = document.getElementById('postcode');
      const doorstepsEl = document.getElementById('doorsteps');
      const bestTimeEl = document.getElementById('bestTime');

      const name = nameEl ? nameEl.value.trim() : "";
      const email = emailEl ? emailEl.value.trim() : "";
      const phone = phoneEl ? phoneEl.value.trim() : "";
      const postcode = postcodeEl ? postcodeEl.value.trim() : "";
      const doorsteps = doorstepsEl ? doorstepsEl.value.trim() : "";
      const bestTime = bestTimeEl ? bestTimeEl.value.trim() : "";

      const nameerror = document.querySelector('.nameerror');
      const emailerror = document.querySelector('.emailerror');
      const phoneerror = document.querySelector('.phoneerror');
      const postcodeerror = document.querySelector('.postcodeerror');
      const doorstep_error = document.querySelector('.doorstep_error');
      const bestTimeError = document.querySelector('.bestTimeError');

      // ===== Regex =====
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // ===== Name =====
      if (name === "") {
        if (nameerror) {
          nameerror.innerText = "Please enter your name.";
          nameerror.style.display = 'block';
        }
        if (!isError) firstErrorElement = nameerror;
        isError = true;
      } else {
        if (nameerror) nameerror.style.display = 'none';
      }

      // ===== Email =====
      if (email === "") {
        if (emailerror) {
          emailerror.innerText = "Please enter your email address.";
          emailerror.style.display = 'block';
        }
        if (!isError) firstErrorElement = emailerror;
        isError = true;
      } else if (!emailRegex.test(email)) {
        if (emailerror) {
          emailerror.innerText = "Please enter a valid email address.";
          emailerror.style.display = 'block';
        }
        if (!isError) firstErrorElement = emailerror;
        isError = true;
      } else {
        if (emailerror) emailerror.style.display = 'none';
      }

      // ===== Phone =====
      if (phone === "") {
        if (phoneerror) {
          phoneerror.innerText = "Please enter your phone number.";
          phoneerror.style.display = 'block';
        }
        if (!isError) firstErrorElement = phoneerror;
        isError = true;
      } else {
        // Must await async validator
        const phoneOk = await isValidPhone(phone);
        if (!phoneOk) {
          if (phoneerror) {
            phoneerror.innerText = "Please enter a valid UK phone number.";
            phoneerror.style.display = 'block';
          }
          if (!isError) firstErrorElement = phoneerror;
          isError = true;
        } else {
          if (phoneerror) phoneerror.style.display = 'none';
        }
      }

      // ===== Postcode =====
      if (postcode === "") {
        if (postcodeerror) {
          postcodeerror.innerText = "Please enter your postcode.";
          postcodeerror.style.display = 'block';
        }
        if (!isError) firstErrorElement = postcodeerror;
        isError = true;
      } else if (!valid_postcode(postcode)) {
        if (postcodeerror) {
          postcodeerror.innerText = "Please enter a valid postcode.";
          postcodeerror.style.display = 'block';
        }
        if (!isError) firstErrorElement = postcodeerror;
        isError = true;
      } else {
        if (postcodeerror) postcodeerror.style.display = 'none';
      }

      // ===== Doorsteps =====
      if (doorsteps === "") {
        if (doorstep_error) {
          doorstep_error.innerText = "Please enter your doorsteps.";
          doorstep_error.style.display = 'block';
        }
        if (!isError) firstErrorElement = doorstep_error;
        isError = true;
      } else {
        if (doorstep_error) doorstep_error.style.display = 'none';
      }

      // ===== Best Time =====
      if (bestTime === "" || bestTime === "Select an Option") {
        if (bestTimeError) {
          bestTimeError.innerText = "Please select the best time.";
          bestTimeError.style.display = 'block';
        }
        if (!isError) firstErrorElement = bestTimeError;
        isError = true;
      } else {
        if (bestTimeError) bestTimeError.style.display = 'none';
      }

      // ===== Scroll to first error if any =====
      if (isError && firstErrorElement) {
        try {
          firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (typeof firstErrorElement.focus === 'function') firstErrorElement.focus({ preventScroll: false });
        } catch (ex) {
          // ignore scroll errors
        }
        console.log("❌ Please fix the highlighted errors.");
        return;
      }

      // ===== No Errors: Proceed with submission =====
      console.log("✅ All validations passed!");

      // get IP address (non-blocking fallback handled)
      

      // prepare lead payload - send .value, not the element
      const requestData = {
        key: "42c4ea91c662a693e6479788c105bf6f",
        lead: {
          campid: "ECO4",
          sid: "1",
          email: email,
          ownership_status: selectedOptionEl ? selectedOptionEl.value : "",
          benefits: benefitVal,
          existing_boiler: boilerType,
          fuel: boilerFuel,
          boiler_pre_april_05: boileryearoptionEl ? boileryearoptionEl.value : "",
          uploadedimages: (document.getElementById('uploadedImages') && document.getElementById('uploadedImages').value) ? document.getElementById('uploadedImages').value : "",
          fullname: name,
          lastname: "",
          building: doorsteps,
          postcode: postcode,
          phone1: phone,
          ipaddress: ipaddress,
          source: source,
          c1: c1,
        }
      };
      console.log("requestData", requestData);
      // send to API via proxy
      const endpoint = `https://monetise.leadbyte.co.uk/restapi/v1.2/leads`;
      const [response, error] = await corsRequest(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (error) {
        console.error("Submission error:", error);
      } else {
        console.log("response", response);
        const form = document.getElementById('mainform');
    const thankyouDiv = document.querySelector('.thankyoudiv');

    if (form) form.style.display = 'none';
    if (thankyouDiv) thankyouDiv.style.display = 'block';
      }
    });
  }

  // ---- File dropzone & upload ----
  const dropzone = document.getElementById("dropzone-area");
  const fileInput = document.getElementById("uploadImages");
  const uploadedImagesInput = document.getElementById("uploadedImages"); // hidden input
  let filesArray = []; // local File objects
  let uploadedUrls = []; // returned urls from server

  function renderFiles() {
    if (!dropzone) return;
    const messageDiv = dropzone.querySelector(".dz-message");
    if (!messageDiv) return;

    messageDiv.innerHTML = ""; // Clear previous content

    if (filesArray.length === 0) {
      // put placeholder
      messageDiv.innerHTML = `
        <svg viewBox="0 0 640 640" width="50px" height="50px" fill="currentColor" aria-hidden="true">
          <path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"></path>
        </svg>
        <span class="modern-title">Drag & Drop Files, <span>Choose Files to Upload</span></span>
      `;
      return;
    }

    filesArray.forEach((file, index) => {
      const fileDiv = document.createElement("div");
      fileDiv.className = "uploaded-file";
      fileDiv.innerHTML = `
        <span>${file.name}</span>
        <span class="remove-file" data-index="${index}" style="cursor:pointer;color:red;margin-left:10px;" tabindex="0" role="button" aria-label="Remove file">&times;</span>
      `;
      messageDiv.appendChild(fileDiv);
    });
  }

  function handleFiles(selectedFiles) {
    // add new files (FileList => array)
    for (let file of selectedFiles) {
      filesArray.push(file);
    }
    renderFiles();
    uploadFiles(); // upload new batch
  }

  // Upload files to server (upload.php returns array of URLs)
  async function uploadFiles() {
  if (filesArray.length === 0) return;

  const formData = new FormData();
  for (const file of filesArray) {
    formData.append('uploadImages[]', file);
  }

  try {
    const res = await fetch('/eco4/upload/upload.php', {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) throw new Error(`Server returned ${res.status}`);

    const urls = await res.json();
    uploadedUrls = urls;
    uploadedImagesInput.value = uploadedUrls.join(',');
    console.log('✅ Uploaded image URLs:', uploadedUrls);
  } catch (err) {
    console.error('❌ Upload error:', err);
  }
}


  // Open file picker when clicking dropzone unless clicking a remove button
  if (dropzone) {
    dropzone.addEventListener("click", (e) => {
      const removeBtn = e.target.closest('.remove-file');
      if (removeBtn) {
        // handle remove
        const index = Number(removeBtn.getAttribute("data-index"));
        if (!Number.isNaN(index)) {
          filesArray.splice(index, 1);
          renderFiles();
          uploadFiles();
        }
        return; // do not open file picker
      }
      // otherwise open file picker
      if (fileInput) fileInput.click();
    });

    // Drag events
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });

    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));

    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      handleFiles(e.dataTransfer.files);
    });
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files.length) handleFiles(e.target.files);
    });
  }

  // ---- Proxy CORS helper ----
async function corsRequest(u, options) {
  // const url = "https://corsproxy.io/?" + encodeURIComponent(u);
  const url = window.location.origin + "/eco4/proxy.php?" + encodeURIComponent(u);
  window.lastFetch = async () => {
    return await fetch(url, options);
  }
  let res = null;
  let error = null;
  try {
    res = await fetch(url, options);
    try {
      res = await res.text();
      res = JSON.parse(res);
    } catch (e) {
      error = e;
      console.log(e);
    }
  } catch (e) {
    error = e;
    console.log(error);
  }
  return [res, error];
}

  // ---------------- end DOMContentLoaded ----------------
});
// When the form page loads
document.addEventListener("DOMContentLoaded", () => {
  // Get the query parameters from the URL
  const urlParams = new URLSearchParams(window.location.search);
  const postcode = urlParams.get("postcode"); // get ?postcode=... value

  // If postcode exists, fill it into the input field
  if (postcode) {
    const postcodeInput = document.getElementById("postcode");
    if (postcodeInput) {
      postcodeInput.value = postcode;
    }
  }
});
