// Easy for understanding

// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/m/MessageBox",
//     "sap/ui/core/format/DateFormat",
//     "sap/m/MessageToast",

// ], (Controller, JSONModel, MessageBox, DateFormat, MessageToast) => {
//     "use strict";

//     return Controller.extend("vpsimulator.controller.View1", {
//         onInit() {
//             debugger
//             this.getView().setModel(new JSONModel({
//                 employeeInfo: {},
//                 assignments: [],
//                  payoutCalculations: {} 
//             }), "simModel");
//             this.getView().byId("detailsPage").addStyleClass("sapUiContentPadding");
//         },
//         onAchievementChange(oEvent) {
//             debugger
//             const oInput = oEvent.getSource();
//             debugger
//             const sValue = oInput.getValue();
//             const fAchievement = parseFloat(sValue);
//             debugger
//             if (isNaN(fAchievement)) {
//                 this._updatePayoutForInput(oInput, "");
//                 debugger
//                 return;
//             }
        

//             debugger
           
//           const sAmountField = oInput.data("amountField");

//     // Define points array based on the field
//             let points;
//             if (sAmountField === "employeeEngagementAmount") {
//                 points = [
//                     { ach: 68, payout: 0 },            // less than 68% -> 0%
//                     { ach: 68, payout: 70 },          // 68% -> 70%
//                     { ach: 72, payout: 100 },         // 72% -> 100%
//                     { ach: 74, payout: 115 }          // 74% and above -> 115%
//                 ];
//             } else {
//                 // Default points for other fields
//                 points = [
//                     { ach: 90, payout: 0 },
//                     { ach: 90, payout: 70 },
//                     { ach: 100, payout: 100 },
//                     { ach: 105, payout: 115 }
//                 ];
//             }

//             const payout = this._calculateInterpolatedPayout(fAchievement, points);
//             this._updatePayoutForInput(oInput, payout.toFixed(2));
//         },

// //udate rows in a table
//         _updatePayoutForInput(oInput, sPayout) {
//             const oRow = oInput.getParent();
//             debugger
//             if (!oRow) return;
//             const aCells = oRow.getCells();
//             debugger
//             if (aCells.length > 1 && aCells[1].isA("sap.m.Text")) {
//                 aCells[1].setText(sPayout);
//             }
//         },


//         _updatePayoutForInput(oInput, sPayoutPercent) {
//             const oRow = oInput.getParent();
//             if (!oRow) return;

//             const aCells = oRow.getCells();
//             const oPayoutText = aCells[1];
//             debugger
//             const oTotalPayoutText = aCells[2];

//             // 1. Update the 'Payout %' column
//             if (oPayoutText.isA("sap.m.Text")) {
//                 debugger
//                 oPayoutText.setText(sPayoutPercent);
//             }

//             if (!sPayoutPercent && sPayoutPercent !== "0") {
//                 if (oTotalPayoutText.isA("sap.m.Text")) {
//                     oTotalPayoutText.setText("");
//                 }
//                 return;
//             }

//             // 2. Calculate and Update the 'Total Payout' column
//             const fPayout = parseFloat(sPayoutPercent) || 0;
            
//             // Get the corresponding amount field from the custom data attached in the XML
//             const sAmountFieldKey = oInput.data("amountField");
//             if (!sAmountFieldKey) {
//                 oTotalPayoutText.setText("0.00");
//                 return;
//             }

//             const oModel = this.getView().getModel("simModel");
//             // Assuming data is for the first assignment
//             debugger
//             const sAmountPath = `/assignments/0/bonusPlanData/${sAmountFieldKey}`;
//             debugger
//             const fAmount = parseFloat(oModel.getProperty(sAmountPath)) || 0;

//             // Calculate Total Payout: (Amount * Payout %) / 100
//             const fTotalPayout = (fAmount * fPayout) / 100;
// debugger
//             if (oTotalPayoutText.isA("sap.m.Text")) {
//                 debugger
//                 // Format to 2 decimal places
//                 oTotalPayoutText.setText(fTotalPayout.toFixed(2));
//             }
//              const sTargetPath = "/payoutCalculations/" + sAmountFieldKey;
//             oModel.setProperty(sTargetPath, fTotalPayout);

//             this._calculateGrandTotal();

//         },

//          _calculateGrandTotal() {
//             debugger
//             const oModel = this.getView().getModel("simModel");
//             const oCalculations = oModel.getProperty("/payoutCalculations");
//             let fGrandTotal = 0;

//             if (oCalculations && typeof oCalculations === 'object') {
//                 for (const key in oCalculations) {
//                     const value = oCalculations[key];
//                     if (typeof value === 'number') {
//                         fGrandTotal += value;
//                     }
//                 }
//             }

//             const oGrandTotalControl = this.byId("grandTotalText");
//             if (oGrandTotalControl) {
//                 oGrandTotalControl.setNumber(fGrandTotal.toFixed(2));
//             }
//         },

// //doing the calculation
//         _calculateInterpolatedPayout(achievement, points) {
//             if (achievement < points[0].ach) return 0;
//             debugger
//             const lastPoint = points[points.length - 1];
//             if (achievement >= lastPoint.ach) return lastPoint.payout;

//             for (let i = 0; i < points.length - 1; i++) {
//                 if (achievement >= points[i].ach && achievement < points[i + 1].ach) {
//                     const { ach: A0, payout: P0 } = points[i];
//                     const { ach: A1, payout: P1 } = points[i + 1];
//                     if (A1 === A0) { // Avoid divide by zero if duplicate achievement points
//                         return P1;
//                     }
//                     return P0 + ((P1 - P0) / (A1 - A0)) * (achievement - A0);
//                 }
//             }
//             return 0;
//         },


        
//         onFetchUserData() {
//     debugger;
//     const PsNumber = this.getView().byId("userIdInput").getValue();
//     const oView = this.getView();
//     debugger;
//     if (!PsNumber) {
//         MessageToast.show("Please enter an Employee ID");
//         return;
//     }

//     // Clear previous data and set the view to busy
//     oView.getModel("simModel").setData({ employeeInfo: {}, assignments: [] });
//     debugger;
//     oView.setBusy(true);

//     const sBaseUrl = this._getExternalServiceRuntimeBaseURL();
//     debugger;
//     const that = this; // Store reference to 'this' for use inside AJAX callbacks

//     // --- Step 1: Fetch the main Employee Information ---
//     const userUrl = sBaseUrl + `odata/v2/User?$filter=userId eq '${PsNumber}'&$select=userId,displayName,empInfo/jobInfoNav/employmentNav/startDate,empInfo/jobInfoNav/company,empInfo/jobInfoNav/payGrade,bonusTarget&$expand=empInfo/jobInfoNav/employmentNav&$format=json`;

//     $.ajax({
//         url: userUrl,
//         method: "GET",
//         success: (userData) => {
//             let employeeInfoData = {};
//             if (userData.d?.results?.length > 0) {
//                 const fullRecord = userData.d.results[0];
//                 debugger;
//                 const sStartDate = fullRecord.empInfo.jobInfoNav.results[0].employmentNav.startDate;
//                 employeeInfoData = {
//                     firstName: fullRecord.displayName,
//                     payGrade: fullRecord.empInfo.jobInfoNav.results[0].payGrade,
//                     company: fullRecord.empInfo.jobInfoNav.results[0].company,
//                     startDate: sStartDate ? that._formatDate(sStartDate) : "",
//                     bonusTarget: fullRecord.bonusTarget
//                 };
//             }

//             const assignmentUrl = sBaseUrl + `odata/v2/cust_Assignmentdata?$filter=externalCode eq '${PsNumber}'&fromDate=2021-01-01&toDate=2040-01-30&$expand=cust_BonusplannameNav/cust_bonusplanC&$format=json`;

//             $.ajax({
//                 url: assignmentUrl,
//                 method: "GET",
//                 success: (assignmentData) => {
//                     let assignmentsList = [];
//                     if (assignmentData.d?.results?.length > 0) {
//                         debugger;
//                         assignmentsList = assignmentData.d.results.map((assignment) => {
//                             debugger;
//                             const bonusPlan = assignment.cust_BonusplannameNav?.cust_bonusplanC || {};
//                             debugger;
//                             const oStartDate = new Date(parseInt(assignment.cust_Startdate.substr(6), 10));
//                             debugger
//                             const oEndDate = new Date(parseInt(assignment.cust_enddate.substr(6), 10));

//                             const iDays = that._getDaysBetween(oStartDate, oEndDate);
//                             const iYear = oStartDate.getFullYear(); // or any rule you want
//                             const iYearDays = that._isLeapYear(iYear) ? 366 : 365;

//                             const fProration = (iDays / iYearDays); //
//                             debugger
//                             const basisNum = Number(assignment.cust_basis) || 0;
//                             const proratedamt = (basisNum * fProration).toFixed(2);
//                             // // function to calculate amount based on basis and weightage
//                             function calcAmount(weightage, proratedamt) {
//                                 debugger
//                                 const num = Number(weightage) || 0;
//                                 const prorated = Number(proratedamt) || 0;
//                                 return (num * prorated).toFixed(2);
//                             }


//                             // debugger;
//                             return {
//                                 // Assignment Fields
//                                 userId: assignment.externalCode,
//                                 // firstName: assignment.cust_Firstname,
//                                 // lastName: assignment.cust_lastname,
//                                 bonusPlanName: assignment.cust_Bonusplanname,
//                                  proration:  (fProration * 100).toFixed(2),
//                                 proratedamt: proratedamt,
//                                 startDate: that._formatDate(assignment.cust_Startdate),
//                                 endDate: that._formatDate(assignment.cust_enddate),
//                                 jobGrade: assignment.cust_Grade,
//                                 // country: assignment.cust_country,
//                                 // title: assignment.cust_title,
//                                 // currencyCode: assignment.cust_currencycode,
//                                 basis: assignment.cust_basis,
//                                 businessUnitName: assignment.cust_Businessunitname,
//                                 // deliveryUnitName: assignment.cust_Deliveryunitname,
//                                 // Bonus Plan Fields
//                                 bonusPlanData: {
//                                     companyEbit: bonusPlan.results[0].cust_Weightage,
                                    
//                                     companyEbitAmount: calcAmount(bonusPlan.results[0].cust_Weightage, proratedamt),

//                                     invoicedRevenue: bonusPlan.results[1].cust_Weightage,
//                                     invoicedRevenueAmount: calcAmount(bonusPlan.results[1].cust_Weightage, proratedamt),

//                                     contributionMargin: bonusPlan.results[2].cust_Weightage,
//                                     contributionMarginAmount: calcAmount(bonusPlan.results[2].cust_Weightage, proratedamt),

//                                     voluntaryAttrition: bonusPlan.results[3].cust_Weightage,
//                                    voluntaryAttritionAmount: calcAmount(bonusPlan.results[3].cust_Weightage, proratedamt),

//                                     employeeEngagement: bonusPlan.results[4].cust_Weightage,
//                                   employeeEngagementAmount: calcAmount(bonusPlan.results[4].cust_Weightage, proratedamt),

//                                     cSat: bonusPlan.results[5].cust_Weightage,
//                                     cSatAmount: calcAmount(bonusPlan.results[5].cust_Weightage, proratedamt),

//                                     nps: bonusPlan.results[6].cust_Weightage,
//                                   npsAmount: calcAmount(bonusPlan.results[6].cust_Weightage, proratedamt),

//                                     coverage: bonusPlan.results[7].cust_Weightage,
//                                     coverageAmount: calcAmount(bonusPlan.results[7].cust_Weightage, proratedamt),

//                                     buildTechQuotient: bonusPlan.results[8].cust_Weightage,
//                                     buildTechQuotientAmount: calcAmount(bonusPlan.results[8].cust_Weightage, proratedamt),

//                                 },
//                             };
//                         });
//                     }
//                     const currentModelData = oView.getModel("simModel").getData();
//                     const finalModelData = {
//                         currentModelData,
//                         employeeInfo: employeeInfoData,
//                         assignments: assignmentsList
//                     };
//                     oView.getModel("simModel").setData(finalModelData);
//                     debugger;
//                     // MessageToast.show(`Data fetched. Found ${finalModelData.assignments.length} assignment(s).`);
//                     oView.setBusy(false); // Stop busy indicator
//                 },

//                 error: (oError) => {
//                     that._handleError(oError);
//                     oView.setBusy(false);
//                 }
//             });
//         },
//         error: (oError) => {
//             that._handleError(oError);
//             oView.setBusy(false);
//         }
//     });
// },

//     _isLeapYear: function(year) {
        
//         return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
//     },

//     _getDaysBetween: function(dStart, dEnd) {
       
//         const oneDayMs = 24 * 60 * 60 * 1000;
//         const diffMs = dEnd.getTime() - dStart.getTime();
//         return Math.round(diffMs / oneDayMs) + 1;
//     },
     
// _getPayoutPercentForField(sAmountFieldKey) {
//     // Find the table row input for this amountField key and get payout % text
//     const oTable = this.getView().byId("payoutsTable");
//     const items = oTable.getItems();
//     for (let i=0; i < items.length; i++){
//         const cells = items[i].getCells();
//         if (cells.length < 3) continue;
//         const oInput = cells[0]; // Assuming Input is first cell
//         if (oInput.data("amountField") === sAmountFieldKey) {
//             // payout% Text is the next cell usually [1]
//             const payoutText = cells[1].getText ? cells[1].getText() : "0";
//             return parseFloat(payoutText) || 0;
//         }
//     }
//     return 0;
// },

//         _formatDate(sDate) {
//             if (!sDate || !sDate.includes("Date")) {
//                 debugger
//                 return "";
//             }
//             debugger
//             const iTimestamp = parseInt(sDate.substr(6));
//             debugger
//             const oDate = new Date(iTimestamp);
//             return DateFormat.getDateInstance({ pattern: "dd.MM.yyyy" }).format(oDate);
//         },

//         _getExternalServiceRuntimeBaseURL() {
//             // This function remains the same
//             const oComponent = this.getOwnerComponent();
//             if (oComponent) {
//                 debugger
//                 return oComponent.getManifestObject()._oBaseUri._string;
//             }
//             console.error("Component could not be found.");
//             return "";
//         },

//         _handleError(oError) {
//             const sStatus = oError.status;
//             const sStatusText = oError.statusText;
//             MessageBox.error(`Failed to fetch data. Status: ${sStatus} (${sStatusText})`, {
//                 details: oError.responseText
//             });
//         }
//     });
// });


//Full Working CODE


// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/m/MessageBox",
//     "sap/ui/core/format/DateFormat",
//     "sap/m/MessageToast",
// ], (Controller, JSONModel, MessageBox, DateFormat, MessageToast) => {
//     "use strict";

//     return Controller.extend("vpsimulator.controller.View1", {
//         onInit() {
//             debugger
//             this.getView().setModel(new JSONModel({
//                 employeeInfo: {},
//                 assignments: []          // each element will have payoutCalculations + grandTotal
//             }), "simModel");
//             this.getView().byId("detailsPage").addStyleClass("sapUiContentPadding");
//         },

//         onAchievementChange(oEvent) {
//             debugger
//             const oInput = oEvent.getSource();
//             const sValue = oInput.getValue();
//             const fAchievement = parseFloat(sValue);

//             // get assignment index from binding path  "/assignments/0/bonusPlanData/..."
//             const oCtx = oInput.getBindingContext("simModel");
//             debugger
//             const sPath = oCtx && oCtx.getPath();
//             const aParts = sPath ? sPath.split("/") : [];
//             const iAssignmentIndex = parseInt(aParts[2], 10); // "assignments","0",...
// debugger
//             if (isNaN(fAchievement)) {
//                 this._updatePayoutForInput(oInput, "", iAssignmentIndex);
//                 return;
//             }

//             const sAmountField = oInput.data("amountField");
//             let points;

//             if (sAmountField === "employeeEngagementAmount") {
//                 points = [
//                     { ach: 68, payout: 0 },
//                     { ach: 68, payout: 70 },
//                     { ach: 72, payout: 100 },
//                     { ach: 74, payout: 115 }
//                 ];
//             } else {
//                 points = [
//                     { ach: 90, payout: 0 },
//                     { ach: 90, payout: 70 },
//                     { ach: 100, payout: 100 },
//                     { ach: 105, payout: 115 }
//                 ];
//             }

//             const payout = this._calculateInterpolatedPayout(fAchievement, points);
//             this._updatePayoutForInput(oInput, payout.toFixed(2), iAssignmentIndex);
//         },

//         // NEW: now also receives iAssignmentIndex
//         _updatePayoutForInput(oInput, sPayoutPercent, iAssignmentIndex) {
//             debugger
//             const oModel = this.getView().getModel("simModel");
//             const oRow = oInput.getParent();
//             if (!oRow) return;
//             debugger
//             const aCells = oRow.getCells();
//             const oPayoutText = aCells[3];
//             const oTotalPayoutText = aCells[4];

//             const sAmountFieldKey = oInput.data("amountField");

//             if (sPayoutPercent === "" || sPayoutPercent == null) {
//                 // Clear payout and total payout if empty string or null is passed
//                 oPayoutText.setText("");
//                 oTotalPayoutText.setText("");
//                 debugger
//                 // Clear this payout in the assignment‑specific calculations
//                 if (sAmountFieldKey) {
//                     debugger
//                     const sCalcPathClear =
//                         "/assignments/" + iAssignmentIndex + "/payoutCalculations/" + sAmountFieldKey;
//                     oModel.setProperty(sCalcPathClear, 0);
//                     this._calculateGrandTotal(iAssignmentIndex);
//                 }
//                 return;
//             }

//             const fPayout = parseFloat(sPayoutPercent) || 0;
//             oPayoutText.setText(fPayout.toFixed(2));

//             if (!sAmountFieldKey) {
//                 oTotalPayoutText.setText("0.00");
//                 this._calculateGrandTotal(iAssignmentIndex);
//                 return;
//             }
//             debugger
//             // use assignment‑specific bonusPlanData
//             const sAmountPath =
//                 `/assignments/${iAssignmentIndex}/bonusPlanData/${sAmountFieldKey}`;
//             const fAmount = parseFloat(oModel.getProperty(sAmountPath)) || 0;
//             const fTotalPayout = (fAmount * fPayout) / 100;

//             oTotalPayoutText.setText(fTotalPayout.toFixed(2));

//             // Store this result in this assignment's payoutCalculations
//             const sTargetPath =
//                 "/assignments/" + iAssignmentIndex + "/payoutCalculations/" + sAmountFieldKey;
//             oModel.setProperty(sTargetPath, fTotalPayout);

//             // Now, trigger this assignment's grand total calculation.
//             this._calculateGrandTotal(iAssignmentIndex);
//         },

//         // NEW: grand total per assignment
//         _calculateGrandTotal(iAssignmentIndex) {
//             debugger
//             const oModel = this.getView().getModel("simModel");
//             const sCalcRoot =
//                 "/assignments/" + iAssignmentIndex + "/payoutCalculations";
//             const oCalculations = oModel.getProperty(sCalcRoot);
//             let fGrandTotal = 0;

//             if (oCalculations && typeof oCalculations === "object") {
//                 for (const key in oCalculations) {
//                     const value = oCalculations[key];
//                     if (typeof value === "number") {
//                         fGrandTotal += value;
//                     }
//                 }
//             }

//             // write only to the assignment's property; footer is bound relatively
//             const sGTPath = "/assignments/" + iAssignmentIndex + "/grandTotal";
//             oModel.setProperty(sGTPath, fGrandTotal.toFixed(2));
//         },

//         _calculateInterpolatedPayout(achievement, points) {
//             if (achievement < points[0].ach) return 0;
//             const lastPoint = points[points.length - 1];
//             if (achievement >= lastPoint.ach) return lastPoint.payout;

//             for (let i = 0; i < points.length - 1; i++) {
//                 if (achievement >= points[i].ach && achievement < points[i + 1].ach) {
//                     const { ach: A0, payout: P0 } = points[i];
//                     const { ach: A1, payout: P1 } = points[i + 1];
//                     if (A1 === A0) {
//                         return P1;
//                     }
//                     return P0 + ((P1 - P0) / (A1 - A0)) * (achievement - A0);
//                 }
//             }
//             return 0;
//         },

//         onFetchUserData() {
//             debugger
//             const PsNumber = this.getView().byId("userIdInput").getValue();
//             const oView = this.getView();
//             if (!PsNumber) {
//                 MessageToast.show("Please enter an Employee ID");
//                 return;
//             }

//             oView.setBusy(true);

//             // Clear previous data
//             oView.getModel("simModel").setData({
//                 employeeInfo: {},
//                 assignments: []          // payoutCalculations now live inside assignments
//             });

//             const sBaseUrl = this._getExternalServiceRuntimeBaseURL();
//             const that = this;
//             debugger
//             // --- Step 1: Fetch the main Employee Information ---
//             const userUrl = sBaseUrl +
//                 `odata/v2/User?$filter=userId eq '${PsNumber}'&$select=userId,displayName,empInfo/jobInfoNav/employmentNav/startDate,empInfo/jobInfoNav/company,empInfo/jobInfoNav/payGrade,bonusTarget&$expand=empInfo/jobInfoNav/employmentNav&$format=json`;

//             $.ajax({
//                 url: userUrl,
//                 method: "GET",
//                 success: (userData) => {
//                     let employeeInfoData = {};
//                     if (userData.d?.results?.length > 0) {
//                         const fullRecord = userData.d.results[0];
//                         const sStartDate = fullRecord.empInfo.jobInfoNav.results[0].employmentNav.startDate;
//                         employeeInfoData = {
//                             firstName: fullRecord.displayName,
//                             payGrade: fullRecord.empInfo.jobInfoNav.results[0].payGrade,
//                             company: fullRecord.empInfo.jobInfoNav.results[0].company,
//                             startDate: sStartDate ? that._formatDate(sStartDate) : "",
//                             bonusTarget: fullRecord.bonusTarget
//                         };
//                     }
//                     debugger

//                     // --- Step 2: Fetch the Assignment data ---
//                     const assignmentUrl = sBaseUrl +
//                         `odata/v2/cust_Assignmentdata?$filter=externalCode eq '${PsNumber}'&fromDate=2021-01-01&toDate=2040-01-30&$expand=cust_BonusplannameNav/cust_bonusplanC&$format=json`;

//                     $.ajax({
//                         url: assignmentUrl,
//                         method: "GET",
//                         success: (assignmentData) => {
//                             let assignmentsList = [];
//                             if (assignmentData.d?.results?.length > 0) {
//                                 assignmentsList = assignmentData.d.results.map((assignment) => {
//                                     const bonusPlan = assignment.cust_BonusplannameNav?.cust_bonusplanC || {};
//                                     const oStartDate =
//                                         new Date(parseInt(assignment.cust_Startdate.substr(6), 10));
//                                     const oEndDate =
//                                         new Date(parseInt(assignment.cust_enddate.substr(6), 10));
//                                     debugger
//                                     const iDays = that._getDaysBetween(oStartDate, oEndDate);
//                                     const iYear = oStartDate.getFullYear();
//                                     const iYearDays = that._isLeapYear(iYear) ? 366 : 365;

//                                     const fProration = (iDays / iYearDays);
//                                     const basisNum = Number(assignment.cust_basis) || 0;
//                                     const proratedamt = (basisNum * fProration).toFixed(2);
//                                     debugger
//                                     function calcAmount(weightage, proratedamt) {
//                                         const num = Number(weightage) || 0;
//                                         const prorated = Number(proratedamt) || 0;
//                                         return (num * prorated).toFixed(2);
//                                     }
//                                     debugger
//                                     return {
//                                         userId: assignment.externalCode,
//                                         bonusPlanName: assignment.cust_Bonusplanname,
//                                         proration: (fProration * 100).toFixed(2),
//                                         proratedamt: proratedamt,
//                                         startDate: that._formatDate(assignment.cust_Startdate),
//                                         endDate: that._formatDate(assignment.cust_enddate),
//                                         jobGrade: assignment.cust_Grade,
//                                         basis: assignment.cust_basis,
//                                         businessUnitName: assignment.cust_Businessunitname,

//                                         // per‑assignment calculation data
//                                         payoutCalculations: {},
//                                         grandTotal: 0,

//                                         bonusPlanData: {
//                                             companyEbit: bonusPlan.results[0].cust_Weightage,
//                                             companyEbitAmount: calcAmount(bonusPlan.results[0].cust_Weightage, proratedamt),
//                                             invoicedRevenue: bonusPlan.results[1].cust_Weightage,
//                                             invoicedRevenueAmount: calcAmount(bonusPlan.results[1].cust_Weightage, proratedamt),
//                                             contributionMargin: bonusPlan.results[2].cust_Weightage,
//                                             contributionMarginAmount: calcAmount(bonusPlan.results[2].cust_Weightage, proratedamt),
//                                             voluntaryAttrition: bonusPlan.results[3].cust_Weightage,
//                                             voluntaryAttritionAmount: calcAmount(bonusPlan.results[3].cust_Weightage, proratedamt),
//                                             employeeEngagement: bonusPlan.results[4].cust_Weightage,
//                                             employeeEngagementAmount: calcAmount(bonusPlan.results[4].cust_Weightage, proratedamt),
//                                             cSat: bonusPlan.results[5].cust_Weightage,
//                                             cSatAmount: calcAmount(bonusPlan.results[5].cust_Weightage, proratedamt),
//                                             nps: bonusPlan.results[6].cust_Weightage,
//                                             npsAmount: calcAmount(bonusPlan.results[6].cust_Weightage, proratedamt),
//                                             coverage: bonusPlan.results[7].cust_Weightage,
//                                             coverageAmount: calcAmount(bonusPlan.results[7].cust_Weightage, proratedamt),
//                                             buildTechQuotient: bonusPlan.results[8].cust_Weightage,
//                                             buildTechQuotientAmount: calcAmount(bonusPlan.results[8].cust_Weightage, proratedamt),
//                                         },
//                                         targetData: {}

//                                     };
//                                 });
//                             }

//                             const targetUrl = sBaseUrl +
//                                 "odata/v2/cust_Targetdata?$format=json";
//                                 debugger

//                             $.ajax({
//                                 url: targetUrl,
//                                 method: "GET",
//                                 success: (targetData) => {
//                                     const aTargets = targetData.d?.results || [];

//                                     assignmentsList = assignmentsList.map((assignment) => {
//                                         const jobGradeNum = Number(assignment.jobGrade);
//                                         const bonusPlanName = assignment.bonusPlanName;
// debugger
//                                         const useBU = [5, 6, 7, 13, 14].includes(jobGradeNum);
//                                         const useDU = [8, 9, 10, 11, 12].includes(jobGradeNum);

//                                         const relevantTargets = aTargets.filter((t) => {
//                                             const samePlan = t.cust_Bonusplanname === bonusPlanName;
//                                             if (!samePlan) { return false; }

//                                             if (useBU) {
//                                                 return t.cust_BUcode === assignment.businessUnitName;
//                                             }
//                                             if (useDU) {
//                                                 return t.cust_DUCode === assignment.businessUnitName;
//                                             }
//                                             return false;
//                                         });

//                                         const targetPerParam = {};

//                                         relevantTargets.forEach((t) => {
//                                             // adapt field used to identify parameter
//                                             const paramKey = t.cust_ParameterName; // example field
//                                             switch (paramKey) {
//                                                 case "companyEbit":
//                                                     targetPerParam.companyEbitTarget = t.cust_Target;
//                                                     break;
//                                                 case "invoicedRevenue":
//                                                     targetPerParam.invoicedRevenueTarget = t.cust_Target;
//                                                     break;
//                                                 case "contributionMargin":
//                                                     targetPerParam.contributionMarginTarget = t.cust_Target;
//                                                     break;
//                                                 case "voluntaryAttrition":
//                                                     targetPerParam.voluntaryAttritionTarget = t.cust_Target;
//                                                     break;
//                                                 case "employeeEngagement":
//                                                     targetPerParam.employeeEngagementTarget = t.cust_Target;
//                                                     break;
//                                                 case "cSat":
//                                                     targetPerParam.cSatTarget = t.cust_Target;
//                                                     break;
//                                                 case "nps":
//                                                     targetPerParam.npsTarget = t.cust_Target;
//                                                     break;
//                                                 case "coverage":
//                                                     targetPerParam.coverageTarget = t.cust_Target;
//                                                     break;
//                                                 case "buildTechQuotient":
//                                                     targetPerParam.buildTechQuotientTarget = t.cust_Target;
//                                                     break;
//                                                 default:
//                                                     break;
//                                             }
//                                         });

//                                         return {
//                                             ...assignment,
//                                             targetData: targetPerParam
//                                         };
//                                     });
// debugger
//                             // merge employee info + assignments into model
//                             const currentModelData = oView.getModel("simModel").getData();
//                             debugger
//                             const finalModelData = {
//                                 ...currentModelData,
//                                 employeeInfo: employeeInfoData,
//                                 assignments: assignmentsList
//                             };
//                             oView.getModel("simModel").setData(finalModelData);

//                             MessageToast.show(`Data fetched. Found ${assignmentsList.length} assignment(s).`);
//                             oView.setBusy(false);
//                         },
//                         error: (oError) => {
//                             that._handleError(oError);
//                             oView.setBusy(false);
//                         }
//                     });
//                 },
//                 error: (oError) => {
//                     that._handleError(oError);
//                     oView.setBusy(false);
//                 }
//             });
//         },

//         _isLeapYear(year) {
//             debugger
//             return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
//         },

//         _getDaysBetween(dStart, dEnd) {
//             debugger
//             const oneDayMs = 24 * 60 * 60 * 1000;
//             const diffMs = dEnd.getTime() - dStart.getTime();
//             return Math.round(diffMs / oneDayMs) + 1;
//         },

//         _formatDate(sDate) {
//             debugger
//             if (!sDate || !sDate.includes("Date")) {
//                 return "";
//             }
//             const iTimestamp = parseInt(sDate.substr(6));
//             const oDate = new Date(iTimestamp);
//             return DateFormat.getDateInstance({ pattern: "dd.MM.yyyy" }).format(oDate);
//         },

//         _getExternalServiceRuntimeBaseURL() {
//             debugger
//             const oComponent = this.getOwnerComponent();
//             if (oComponent) {
//                 return oComponent.getManifestObject()._oBaseUri._string;
//             }
//             console.error("Component could not be found.");
//             return "";
//         },

//         _handleError(oError) {
//             const sStatus = oError.status;
//             const sStatusText = oError.statusText;
//             MessageBox.error(`Failed to fetch data. Status: ${sStatus} (${sStatusText})`, {
//                 details: oError.responseText
//             });
//         }
//     });
// });



sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/ui/core/format/DateFormat",
    "sap/m/MessageToast",
], (Controller, JSONModel, MessageBox, DateFormat, MessageToast) => {
    "use strict";
        const BONUS_PLAN_CONFIG = {
        "EFL1 Corporate Bonus Plan": { individual: 0.4, company: 0.6 },
        "EFL2 Corporate Bonus Plan": { individual: 0.5, company: 0.5 },
        "EFL2 GEO Bonus Plan":       { individual: 0.3, company: 0.7 },
        "EFL3 Corporate Bonus Plan": { individual: 0.7, company: 0.3 },
        "EFL3 GEO Bonus Plan":       { individual: 0.6, company: 0.35 },
        "EFL4 Corporate Bonus Plan": { individual: 0.5, company: 0.5 },
        "EFL4 GEO Bonus Plan":       { individual: 0.45, company: 0.55 },

        "HDL1 Bonus Plan": { individual: 0.0, company: 1.0 },
        "HDL2 Bonus Plan": { individual: 0.0, company: 1.0 },
        "HDL3 Bonus Plan": { individual: 0.05, company: 0.95 },
        "HDL4 Bonus Plan": { individual: 0.2, company: 0.8 },

        "Individual Only Payout Bonus Plan": { individual: 1.0, company: 0.0 },

        "VDL1 Bonus Plan": { individual: 0.0, company: 1.0 },
        "VDL2 Bonus Plan": { individual: 0.0, company: 1.0 },
        "VDL3 Bonus Plan": { individual: 0.05, company: 0.95 },
        "VDL4 Bonus Plan": { individual: 0.00, company: 0.8 }
    };

    const PARAMETER_KEY_MAP = {
    "Company EBIT": "companyEbit",
    "Invoiced Revenue (V+H+C)(DG)": "invoiceRevenueVHCDG",
    "Contribution Margin (V+H)(DG)":"contributionMarginVHDG",
    "Invoiced Revenue (H Only)": "invoiceRevenue",
    "Contribution Margin - H only": "contributionMargin",
    "Voluntary Attrition(DG)": "voluntaryAttrition",
    "Employee Engagement Index(DG)": "employeeEngagement",
    "C-SAT": "cSat",
    "NPS": "nps",
    "Coverage": "coverage",
    "Build Technology Quotient": "buildTechQuotient"
};

    return Controller.extend("vpsimulator.controller.View1", {
        onInit() {
            debugger
            this.getView().setModel(new JSONModel({
                employeeInfo: {},
                assignments: [] ,
                overallTotalPayout: "0.00" ,
                showOverallSummary: false 
                
            }), "simModel");
            
            this.getView().byId("detailsPage").addStyleClass("sapUiContentPadding");
        },

        onAchievementChange(oEvent) {
            debugger
            const oInput = oEvent.getSource();
            const sValue = oInput.getValue();
            const fAchievement = parseFloat(sValue);
debugger
            // get assignment index from binding path  "/assignments/0/bonusPlanData/..."
            const oCtx = oInput.getBindingContext("simModel");
            debugger
            const sPath = oCtx && oCtx.getPath();
            const aParts = sPath ? sPath.split("/") : [];
            const iAssignmentIndex = parseInt(aParts[2], 10); // "assignments","0",...
            debugger
            if (isNaN(fAchievement)) {
                this._updatePayoutForInput(oInput, "", iAssignmentIndex);
                return;
            }

            const sAmountField = oInput.data("amountField");
            let points;

            if (sAmountField === "employeeEngagement") {
                points = [
                    { ach: 68, payout: 0 },
                    { ach: 68, payout: 70 },
                    { ach: 72, payout: 100 },
                    { ach: 74, payout: 115 }
                ];
            } else {
                points = [
                    { ach: 90, payout: 0 },
                    { ach: 90, payout: 70 },
                    { ach: 100, payout: 100 },
                    { ach: 105, payout: 115 }
                ];
            }

            const payout = this._calculateInterpolatedPayout(fAchievement, points);
            this._updatePayoutForInput(oInput, payout.toFixed(2), iAssignmentIndex);
        },

        // NEW: now also receives iAssignmentIndex
        // _updatePayoutForInput(oInput, sPayoutPercent, iAssignmentIndex) {
        //     debugger
        //     const oModel = this.getView().getModel("simModel");
        //     const oRow = oInput.getParent();
        //     if (!oRow) return;
        //     debugger
        //     const aCells = oRow.getCells();
        //     const oPayoutText = aCells[3];
        //     const oTotalPayoutText = aCells[4];

        //     const sAmountFieldKey = oInput.data("amountField");

        //     if (sPayoutPercent === "" || sPayoutPercent == null) {
        //         // Clear payout and total payout if empty string or null is passed
        //         oPayoutText.setText("");
        //         oTotalPayoutText.setText("");
        //         debugger
        //         // Clear this payout in the assignment-specific calculations
        //         if (sAmountFieldKey) {
        //             debugger
        //             const sCalcPathClear =
        //                 "/assignments/" + iAssignmentIndex + "/payoutCalculations/" + sAmountFieldKey;
        //             oModel.setProperty(sCalcPathClear, 0);
        //             this._calculateGrandTotal(iAssignmentIndex);
        //         }
        //         return;
        //     }

        //     const fPayout = parseFloat(sPayoutPercent) || 0;
        //     oPayoutText.setText(fPayout.toFixed(2));

        //     if (!sAmountFieldKey) {
        //         oTotalPayoutText.setText("0.00");
        //         this._calculateGrandTotal(iAssignmentIndex);
        //         return;
        //     }
        //     debugger
        //     // use assignment-specific bonusPlanData
        //     const sAmountPath =
        //         `/assignments/${iAssignmentIndex}/bonusPlanData/${sAmountFieldKey}`;
        //     const fAmount = parseFloat(oModel.getProperty(sAmountPath)) || 0;
        //     const fTotalPayout = (fAmount * fPayout) / 100;

        //     oTotalPayoutText.setText(fTotalPayout.toFixed(2));

        //     // Store this result in this assignment's payoutCalculations
        //     const sTargetPath =
        //         "/assignments/" + iAssignmentIndex + "/payoutCalculations/" + sAmountFieldKey;
        //     oModel.setProperty(sTargetPath, fTotalPayout);

        //     // Now, trigger this assignment's grand total calculation.
        //     this._calculateGrandTotal(iAssignmentIndex);
        // },


    _updatePayoutForInput(oInput, sPayoutPercent, iAssignmentIndex) {
            debugger
    const oModel = this.getView().getModel("simModel");
    const oRow = oInput.getParent();
    if (!oRow) return;

    const aCells = oRow.getCells();
    const oPayoutText = aCells[3];
    const oTotalPayoutText = aCells[4];

    const sAmountFieldKey = oInput.data("amountField");

    if (sPayoutPercent === "" || sPayoutPercent == null) {
        oPayoutText.setText("");
        oTotalPayoutText.setText("");
        if (sAmountFieldKey) {
            const sCalcPathClear =
                `/assignments/${iAssignmentIndex}/payoutCalculations/${sAmountFieldKey}`;
            oModel.setProperty(sCalcPathClear, 0);
            this._calculateGrandTotal(iAssignmentIndex);
        }
        return;
    }

    const fPayout = parseFloat(sPayoutPercent) || 0;
    oPayoutText.setText(fPayout.toFixed(2));

    if (!sAmountFieldKey) {
        oTotalPayoutText.setText("0.00");
        this._calculateGrandTotal(iAssignmentIndex);
        return;
    }

    // ✅ get amount from current row
    const oCtx = oInput.getBindingContext("simModel");
    if (!oCtx) { return; }

    const oRowData = oCtx.getObject();    // row of bonusPlanData[]
    const fAmount  = parseFloat(oRowData.amount) || 0;

    const fTotalPayout = (fAmount * fPayout) / 100;
    oTotalPayoutText.setText(fTotalPayout.toFixed(2));

    const sTargetPath =
        `/assignments/${iAssignmentIndex}/payoutCalculations/${sAmountFieldKey}`;
    oModel.setProperty(sTargetPath, fTotalPayout);

    this._calculateGrandTotal(iAssignmentIndex);
},


        _getIndividualPayoutPercent(iRating) {
            debugger
            if (iRating < 3) {
                return 0;
            } else if (iRating === 3) {
                return 70;
            } else if (iRating === 4) {
                return 100;
            } else if (iRating === 5) {
                return 115;
            }
            return 0;
        },



    onIndividualRatingChange(oEvent) {
            debugger
            const oSelect = oEvent.getSource();
            const sValue = oEvent.getParameter("selectedItem").getKey();

            if (!sValue) {
                return;
            }

            const iRating = parseInt(sValue, 10);
            if (isNaN(iRating)) {
                return;
            }

            const oModel = this.getView().getModel("simModel");
            const aAssignments = oModel.getProperty("/assignments");

            aAssignments.forEach((oAssignment, iIndex) => {
                // 🔹 Set rating for ALL
oAssignment.individual = oAssignment.individual || {};
                oAssignment.individual.rating = iRating;

                // 🔹 Lock only assignments AFTER first one
                oAssignment.individual.ratingLocked = iIndex !== 0;

                const fPayoutPercent = this._getIndividualPayoutPercent(iRating);
                const fBase = parseFloat(oAssignment.proratedIndividualAmt) || 0;
                const fTotalPayout = (fBase * fPayoutPercent) / 100;

                oAssignment.individual.payoutPercent = fPayoutPercent.toFixed(2);
                oAssignment.individual.totalPayout = fTotalPayout.toFixed(2);
            });

            oModel.setProperty("/assignments", aAssignments);
            oModel.refresh(true);
 aAssignments.forEach((_, iIndex) => {
        this._calculateGrandTotal(iIndex);
    });
        },


        _calculateGrandTotal: function (iAssignmentIndex) {
    debugger;

    const oModel = this.getView().getModel("simModel");
    const sRoot  = "/assignments/" + iAssignmentIndex;

    const oCalculations = oModel.getProperty(sRoot + "/payoutCalculations");
    let fGrandTotalCompany = 0;

    if (oCalculations && typeof oCalculations === "object") {
        Object.keys(oCalculations).forEach((key) => {
            const value = oCalculations[key];
            if (typeof value === "number" && !isNaN(value)) {
                fGrandTotalCompany += value;
            }
        });
    }

    // Individual payout as number
    const fIndividual = parseFloat(
        oModel.getProperty(sRoot + "/individual/totalPayout")
    ) || 0;

    const fAll = fGrandTotalCompany + fIndividual;

    // Store number; use formatter in view for 2 decimals
    oModel.setProperty(sRoot + "/grandTotalAll", fAll.toFixed(2));

    // Recalculate overall total of all assignments
    this._calculateOverallTotalPayout();
},

        _calculateInterpolatedPayout(achievement, points) {
            if (achievement < points[0].ach) return 0;
            const lastPoint = points[points.length - 1];
            if (achievement >= lastPoint.ach) return lastPoint.payout;

            for (let i = 0; i < points.length - 1; i++) {
                if (achievement >= points[i].ach && achievement < points[i + 1].ach) {
                    const { ach: A0, payout: P0 } = points[i];
                    const { ach: A1, payout: P1 } = points[i + 1];
                    if (A1 === A0) {
                        return P1;
                    }
                    return P0 + ((P1 - P0) / (A1 - A0)) * (achievement - A0);
                }
            }
            return 0;
        },

        _calculateOverallTotalPayout() {
            debugger;
            const oModel = this.getView().getModel("simModel");
            const aAssignments = oModel.getProperty("/assignments") || [];

            let fOverall = 0;
            aAssignments.forEach((oAssignment) => {
                const fRowTotal = parseFloat(oAssignment.grandTotalAll) || 0;
                fOverall += fRowTotal;
            });

            oModel.setProperty("/overallTotalPayout", fOverall);

       
        },

        onFetchUserData() {
            debugger
            const PsNumber = this.getView().byId("userIdInput").getValue();
            const oView = this.getView();
            if (!PsNumber) {
                MessageToast.show("Please enter an Employee ID");
                return;
            }

            oView.setBusy(true);

            // Clear previous data
            oView.getModel("simModel").setData({
                employeeInfo: {},
                assignments: [],
                // payoutCalculations now live inside assignments
            });

            const sBaseUrl = this._getExternalServiceRuntimeBaseURL();
            const that = this;
            debugger
            // --- Step 1: Fetch the main Employee Information ---
            const userUrl = sBaseUrl +
                `odata/v2/User?$filter=userId eq '${PsNumber}'&$select=userId,displayName,empInfo/jobInfoNav/employmentNav/startDate,empInfo/jobInfoNav/company,empInfo/jobInfoNav/payGrade,bonusTarget&$expand=empInfo/jobInfoNav/employmentNav&$format=json`;

            $.ajax({
                url: userUrl,
                method: "GET",
                success: (userData) => {
                    let employeeInfoData = {};
                    if (userData.d?.results?.length > 0) {
                        const fullRecord = userData.d.results[0];
                        const sStartDate = fullRecord.empInfo.jobInfoNav.results[0].employmentNav.startDate;
                        employeeInfoData = {
                            firstName: fullRecord.displayName,
                            payGrade: fullRecord.empInfo.jobInfoNav.results[0].payGrade,
                            company: fullRecord.empInfo.jobInfoNav.results[0].company,
                            startDate: sStartDate ? that._formatDate(sStartDate) : "",
                            bonusTarget: fullRecord.bonusTarget
                        };
                    }
                    debugger

                    // --- Step 2: Fetch the Assignment data ---
                    const assignmentUrl = sBaseUrl +
                        `odata/v2/cust_Assignmentdata?$filter=externalCode eq '${PsNumber}'&fromDate=2021-01-01&toDate=2040-01-30&$expand=cust_BonusplannameNav/cust_bonusplanC&$format=json`;

                    $.ajax({
                        url: assignmentUrl,
                        method: "GET",
                        success: (assignmentData) => {
                            let assignmentsList = [];
                            if (assignmentData.d?.results?.length > 0) {
                                assignmentsList = assignmentData.d.results.map((assignment) => {
                                    const bonusPlan = assignment.cust_BonusplannameNav?.cust_bonusplanC || {};
                                    const oStartDate =
                                        new Date(parseInt(assignment.cust_Startdate.substr(6), 10));
                                    const oEndDate =
                                        new Date(parseInt(assignment.cust_enddate.substr(6), 10));
                                    debugger
                                    const iDays = that._getDaysBetween(oStartDate, oEndDate);
                                    const iYear = oStartDate.getFullYear();
                                    const iYearDays = that._isLeapYear(iYear) ? 366 : 365;

                                    const fProration = (iDays / iYearDays);
                                    const basisNum = Number(assignment.cust_basis) || 0;
                                    const proratedamt = (basisNum * fProration).toFixed(2);

                                    let companyShare = 1.0;
                                    let individualShare = 0.0;

                                    const planName = assignment.cust_Bonusplanname;

                                    if (BONUS_PLAN_CONFIG[planName]) {
                                        individualShare = BONUS_PLAN_CONFIG[planName].individual;
                                        companyShare = BONUS_PLAN_CONFIG[planName].company;
                                    }
                                    const showIndividual = individualShare > 0;  

                                    // numeric prorated amount for calculation
                                    const fProratedAmt = Number(proratedamt) || 0;
                                    const proratedCompanyAmt = (fProratedAmt * companyShare).toFixed(2);
                                    const proratedIndividualAmt = (fProratedAmt * individualShare).toFixed(2);

                                    function calcAmount(weightage, proratedCompanyAmt) {
                                        const num = Number(weightage) || 0;
                                        const prorated = Number(proratedCompanyAmt) || 0;
                                        return (num * prorated).toFixed(2);
                                    }
                                    debugger
                                    return {
                                        userId: assignment.externalCode,
                                        bonusPlanName: assignment.cust_Bonusplanname,
                                         individualVisible: showIndividual, 
                                        proration: (fProration * 100).toFixed(2),
                                        proratedamt: proratedamt,
                                        proratedCompanyAmt: proratedCompanyAmt,    // new field
                                        proratedIndividualAmt: proratedIndividualAmt, // new field
                                        startDate: that._formatDate(assignment.cust_Startdate),
                                        endDate: that._formatDate(assignment.cust_enddate),
                                        jobGrade: assignment.cust_Grade,
                                        basis: assignment.cust_basis,
                                        businessUnitName: assignment.cust_Businessunitname,

                                        // per-assignment calculation data
                                        payoutCalculations: {},
                                        grandTotalAll: 0,
                                        individual: {
                                            rating: "",
                                            payoutPercent: "",
                                            totalPayout: "",

                                        },

                                        bonusPlanData: (bonusPlan.results || []).map(bp => {

                                            const sKey = PARAMETER_KEY_MAP[bp.cust_Parameters];

                                            const fAmount = calcAmount(
                                                bp.cust_Weightage,
                                                proratedCompanyAmt
                                            );
                                            debugger

                                            return {
                                                key: sKey,
                                                parameter: bp.cust_Parameters,
                                                weightage: bp.cust_Weightage,
                                                amount: fAmount,
                                                payoutPercent: "",
                                                payoutAmount: "",
                                                target: 0,  // 👈 Will be updated later with real targets
                                                achievement: ""  // 👈 For input binding
                                            };
                                        }),
                                        individualBonus: {
                                            weightage: individualShare,
                                            amount: proratedIndividualAmt
                                        },
                                        targetData: {}  // 👈 Will be populated later
                                    };
                                });
                            }

                            // --- Step 3: Fetch TARGET DATA and MERGE ---
                            const targetUrl = sBaseUrl + "odata/v2/cust_Targetdata?$format=json";
                            debugger

                            $.ajax({
                                url: targetUrl,
                                method: "GET",
                                // --- INSIDE targetData AJAX success callback ---
                                success: (targetData) => {
                                    const aTargets = targetData.d?.results || [];

                                    assignmentsList = assignmentsList.map((assignment) => {
                                        const jobGradeNum = assignment.jobGrade;
                                        const bonusPlanName = assignment.bonusPlanName;

                                        // Filter relevant targets (unchanged)
                                        const relevantTargets = aTargets.filter((t) => {
                                            if (t.cust_BonusPlanName !== bonusPlanName) return false;
                                            if (["LTTS-5", "LTTS-6", "LTTS-7", "LTTS-13", "LTTS-14"].includes(jobGradeNum)) {
                                                return t.cust_BUcode !== null && t.cust_BUcode !== "";
                                            } else if (["LTTS-8", "LTTS-9", "LTTS-10", "LTTS-11", "LTTS-12"].includes(jobGradeNum)) {
                                                return t.cust_DUCode !== null && t.cust_DUCode !== "";
                                            }
                                            return false;
                                        });

                                        // ✅ DYNAMIC MAPPING - Works for ANY new parameters!
                                        const targetPerParam = {};
                                        debugger
                                        relevantTargets.forEach((t) => {
                                            const paramDisplayName = t.cust_Parameter;

                                            // Reverse lookup: display name → technical key
                                            const technicalKey = Object.keys(PARAMETER_KEY_MAP).find(
                                                displayName => displayName === paramDisplayName
                                            );

                                            if (technicalKey && PARAMETER_KEY_MAP[technicalKey]) {
                                                const targetFieldName = PARAMETER_KEY_MAP[technicalKey] + "Target";
                                                targetPerParam[targetFieldName] = t.cust_Target;
                                            }
                                        });

                                        // Update bonusPlanData with targets (unchanged)
                                        const updatedBonusPlanData = assignment.bonusPlanData.map(bp => {
                                            const sKey = PARAMETER_KEY_MAP[bp.parameter];
                                            const targetValue = targetPerParam[sKey + "Target"] || 0;

                                            return {
                                                ...bp,
                                                target: targetValue
                                            };
                                        });

                                        return {
                                            ...assignment,
                                            targetData: targetPerParam,
                                            bonusPlanData: updatedBonusPlanData
                                        };
                                    });

                                    // Final model update (unchanged)
                                    const currentModelData = oView.getModel("simModel").getData();
                                    const finalModelData = {
                                        ...currentModelData,
                                        employeeInfo: employeeInfoData,
                                        assignments: assignmentsList
                                    };
                                    oView.getModel("simModel").setData(finalModelData);
                                    oView.getModel("simModel").setProperty("/showOverallSummary", true);
                                    MessageToast.show(`Data fetched. Found ${assignmentsList.length} assignment(s).`);
                                    oView.setBusy(false);
                                },

                                error: (oError) => {
                                    that._handleError(oError);
                                    oView.setBusy(false);
                                }
                            });
                        },
                        error: (oError) => {
                            that._handleError(oError);
                            oView.setBusy(false);
                        }
                    });
                },
                error: (oError) => {
                    that._handleError(oError);
                    oView.setBusy(false);
                }
            });
        },

        _isLeapYear(year) {

            return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
        },

        _getDaysBetween(dStart, dEnd) {

            const oneDayMs = 24 * 60 * 60 * 1000;
            const diffMs = dEnd.getTime() - dStart.getTime();
            return Math.round(diffMs / oneDayMs) + 1;
        },

        _formatDate(sDate) {

            if (!sDate || !sDate.includes("Date")) {
                return "";
            }
            const iTimestamp = parseInt(sDate.substr(6));
            const oDate = new Date(iTimestamp);
            return DateFormat.getDateInstance({ pattern: "dd.MM.yyyy" }).format(oDate);
        },

        _getExternalServiceRuntimeBaseURL() {
            debugger
            const oComponent = this.getOwnerComponent();
            if (oComponent) {
                return oComponent.getManifestObject()._oBaseUri._string;
            }
            console.error("Component could not be found.");
            return "";
        },

        _handleError(oError) {
            const sStatus = oError.status;
            const sStatusText = oError.statusText;
            MessageBox.error(`Failed to fetch data. Status: ${sStatus} (${sStatusText})`, {
                details: oError.responseText
            });
        }
    });
});

