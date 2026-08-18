// ============================================================
// CLASSIFICATION PERFORMANCE DASHBOARD
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

    loadMetrics();

});


// ============================================================
// LOAD MODEL METRICS
// ============================================================

async function loadMetrics() {

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/metrics"
        );

        if (!response.ok) {

            throw new Error(
                "Failed to fetch metrics"
            );

        }

        const result = await response.json();

        console.log(
            "API Response:",
            result
        );


        if (result.status !== "success") {

            throw new Error(
                result.message ||
                "API returned an error"
            );

        }


        const data = result.data;


        // ====================================================
        // UPDATE METRIC CARDS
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
        // CONFUSION MATRIX
        // ====================================================

        updateConfusionMatrix(
            data.confusion_matrix
        );


        console.log(
            "Dashboard updated successfully."
        );

    }

    catch (error) {

        console.error(
            "Dashboard Error:",
            error
        );

        showError(
            "Unable to connect to Flask API."
        );

    }

}


// ============================================================
// UPDATE METRIC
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
            `Element #${elementId} not found.`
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
        (value * 100).toFixed(2) + "%";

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

}


// ============================================================
// ERROR MESSAGE
// ============================================================

function showError(
    message
) {

    const errorElement =
        document.getElementById(
            "error-message"
        );


    if (errorElement) {

        errorElement.textContent =
            message;

        errorElement.style.display =
            "block";

    }

}


// ============================================================
// REFRESH DASHBOARD
// ============================================================

function refreshDashboard() {

    loadMetrics();

}