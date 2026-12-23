$(document).ready(function() {

    // Contact form submission
    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        let safeName = $("<div>").text(name).html();
        let safeEmail = $("<div>").text(email).html();

        $("#result").html(
            '<div class="success-msg">' +
            '<h3>Thank You, ' + safeName + '!</h3>' +
            '<p>Your message has been received. We will reply to <strong>' + safeEmail + '</strong> soon.</p>' +
            '</div>'
        );

        $("#contactForm")[0].reset();
    });

});
