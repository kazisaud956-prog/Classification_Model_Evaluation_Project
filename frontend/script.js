```javascript
// ============================================================
// CLASSIFICATION PERFORMANCE DASHBOARD
// ============================================================


// ============================================================
// START DASHBOARD
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    loadMetrics();

});


// ============================================================
// LOAD MODEL METRICS FROM FLASK API
// ============================================================

async function loadMetrics() {

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/metrics"
        );


        if (!response.ok) {

            throw new Error(
                "Failed to fetch metrics from Flask API."
            );

        }


        const result = await response.json();


        console.log("API Response:", result);


        if (result.status !== "success") {

            throw new Error(
                result.message ||
                "API returned an error."
            );

        }


        const data = result.data;


        console.log("Model Data:", data);


        // ====================================================
        // METRIC CARDS
        // ====================================================

        updateMetric(
            "accuracy",
            data.accuracy
        );


        updateMetric(
            "precision",
            data.precision
        );


        updateMetric(
            "recall",
            data.recall
        );


        updateMetric(
            "f1",
            data.f1
        );


        updateMetric(
            "roc_auc",
            data.roc_auc
        );


        // ====================================================
        // PERFORMANCE BARS
        // ====================================================

        updatePerformanceBar(
            "accuracyBar",
            "accuracyBarValue",
            data.accuracy
        );


        updatePerformanceBar(
            "precisionBar",
            "precisionBarValue",
            data.precision
        );


        updatePerformanceBar(
            "recallBar",
            "recallBarValue",
            data.recall
        );


        updatePerformanceBar(
            "f1Bar",
            "f1BarValue",
            data.f1
        );


        updatePerformanceBar(
            "rocBar",
            "rocBarValue",
            data.roc_auc
        );


        // ====================================================
        // CONFUSION MATRIX
        // ====================================================

        updateConfusionMatrix(
            data.confusion_matrix
        );


        // ====================================================
        // HIDE PAGE LOADER
        // ====================================================

        hidePageLoader();


        // ====================================================
        // HIDE ERROR MESSAGE
        // ====================================================

        hideError();


        console.log(
            "Dashboard updated successfully."
        );

    }


    catch (error) {

        console.error(
            "Dashboard Error:",
            error
        );


        hidePageLoader();


        showError(
            "Unable to connect to Flask API."
        );

    }

}


// ============================================================
// UPDATE METRIC CARD
// ============================================================

function updateMetric(
    elementId,
    value
) {

    const element =
        document.getElementById(
            elementId
        );


    if (!element) {

        console.warn(
            "Element not found: #" +
            elementId
        );

        return;

    }


    if (
        value === undefined ||
        value === null ||
        isNaN(Number(value))
    ) {

        element.textContent = "—";

        return;

    }


    const percentage =
        Number(value) * 100;


    element.textContent =
        percentage.toFixed(2) + "%";

}


// ============================================================
// UPDATE PERFORMANCE BAR
// ============================================================

function updatePerformanceBar(
    barId,
    valueId,
    value
) {

    const bar =
        document.getElementById(
            barId
        );


    const valueElement =
        document.getElementById(
            valueId
        );


    if (
        value === undefined ||
        value === null ||
        isNaN(Number(value))
    ) {

        return;

    }


    const percentage =
        Number(value) * 100;


    if (bar) {

        bar.style.width =
            percentage + "%";

    }


    if (valueElement) {

        valueElement.textContent =
            percentage.toFixed(2) + "%";

    }

}


// ============================================================
// UPDATE CONFUSION MATRIX
// ============================================================

function updateConfusionMatrix(
    matrix
) {

    console.log(
        "Confusion Matrix:",
        matrix
    );


    if (!matrix) {

        console.warn(
            "Confusion matrix data not available."
        );

        return;

    }


    try {

        let trueNegative;
        let falsePositive;
        let falseNegative;
        let truePositive;


        // ====================================================
        // ARRAY FORMAT
        // [[TN, FP], [FN, TP]]
        // ====================================================

        if (
            Array.isArray(matrix) &&
            Array.isArray(matrix[0]) &&
            Array.isArray(matrix[1])
        ) {

            trueNegative =
                matrix[0][0];

            falsePositive =
                matrix[0][1];

            falseNegative =
                matrix[1][0];

            truePositive =
                matrix[1][1];

        }


        // ====================================================
        // OBJECT FORMAT
        // ====================================================

        else if (
            typeof matrix === "object"
        ) {

            trueNegative =
                matrix.TN ??
                matrix.tn ??
                matrix.true_negative;

            falsePositive =
                matrix.FP ??
                matrix.fp ??
                matrix.false_positive;

            falseNegative =
                matrix.FN ??
                matrix.fn ??
                matrix.false_negative;

            truePositive =
                matrix.TP ??
                matrix.tp ??
                matrix.true_positive;

        }


        // ====================================================
        // UPDATE CELLS
        // ====================================================

        updateMatrixCell(
            "trueNegative",
            trueNegative
        );


        updateMatrixCell(
            "falsePositive",
            falsePositive
        );


        updateMatrixCell(
            "falseNegative",
            falseNegative
        );


        updateMatrixCell(
            "truePositive",
            truePositive
        );

    }


    catch (error) {

        console.error(
            "Confusion Matrix Error:",
            error
        );

    }

}


// ============================================================
// UPDATE INDIVIDUAL CONFUSION MATRIX CELL
// ============================================================

function updateMatrixCell(
    elementId,
    value
) {

    const element =
        document.getElementById(
            elementId
        );


    if (!element) {

        console.warn(
            "Matrix element not found: #" +
            elementId
        );

        return;

    }


    if (
        value === undefined ||
        value === null
    ) {

        element.textContent = "—";

        return;

    }


    element.textContent =
        value;

}


// ============================================================
// HIDE PAGE LOADER
// ============================================================

function hidePageLoader() {

    const loader =
        document.getElementById(
            "pageLoader"
        );


    if (!loader) {

        console.warn(
            "Page loader element not found."
        );

        return;

    }


    loader.style.display =
        "none";

}


// ============================================================
// SHOW ERROR MESSAGE
// ============================================================

function showError(
    message
) {

    const errorElement =
        document.getElementById(
            "errorMessage"
        );


    const errorText =
        document.getElementById(
            "errorText"
        );


    if (errorElement) {

        errorElement.classList.remove(
            "hidden"
        );


        errorElement.style.display =
            "flex";

    }


    if (errorText) {

        errorText.textContent =
            message;

    }

}


// ============================================================
// HIDE ERROR MESSAGE
// ============================================================

function hideError() {

    const errorElement =
        document.getElementById(
            "errorMessage"
        );


    if (!errorElement) {

        return;

    }


    errorElement.classList.add(
        "hidden"
    );


    errorElement.style.display =
        "none";

}


// ============================================================
// REFRESH DASHBOARD
// ============================================================

function refreshDashboard() {

    loadMetrics();

}
```
