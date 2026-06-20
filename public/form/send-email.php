<?php

header("Access-Control-Allow-Origin: https://demo.aussieglobe.com.au");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

$fullName = htmlspecialchars($_POST['fullName'] ?? '');
$email    = htmlspecialchars($_POST['email'] ?? '');
$phone    = htmlspecialchars($_POST['phone'] ?? '');
$interest = htmlspecialchars($_POST['interest'] ?? '');
$agreed   = isset($_POST['agreed']) ? 'Yes' : 'No';

$to = "info@demo.aussieglobe.com.au"; // or your main email
$subject = "New Consultation Form Submission";

$message = "
New Consultation Form Submission:

Name: $fullName
Email: $email
Phone: $phone
Interest: $interest
Agreed: $agreed
";

$headers = "From: info@demo.aussieglobe.com.au\r\n";
$headers .= "Reply-To: $email\r\n";

if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => "Mail sending failed"]);
}
