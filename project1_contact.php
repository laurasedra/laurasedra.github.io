<?php
// Connect to the MySQL database
include 'includes/db.php';

// Initialize form values, error messages, and submission status
$nameErr = $emailErr = $subjectErr = $messageErr = "";
$name = $email = $subject = $message = "";
$success = false;
$dbError = "";

// Sanitize user input to trim whitespace and escape HTML special characters (XSS protection)
function testInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Run server-side validation and database insert when the form is submitted via POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = testInput($_POST["name"]);
    $email = testInput($_POST["email"]);
    $subject = testInput($_POST["subject"]);
    $message = testInput($_POST["message"]);

    // Validate each field (mirrors the client-side checks in script.js)
    if (empty($name)) {
        $nameErr = "Name is required";
    } elseif (strlen($name) < 3) {
        $nameErr = "Name must be at least 3 letters";
    }

    if (empty($email)) {
        $emailErr = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $emailErr = "Please enter a valid email address";
    }

    if (empty($subject)) {
        $subjectErr = "Subject is required";
    }

    if (empty($message)) {
        $messageErr = "Message is required";
    } elseif (strlen($message) < 20) {
        $messageErr = "Message must be at least 20 characters";
    }

    // If all fields are valid, insert into MySQL using a prepared statement (prevents SQL injection)
    if ($nameErr == "" && $emailErr == "" && $subjectErr == "" && $messageErr == "") {
        $stmt = mysqli_prepare($conn, "INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)");
        mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $subject, $message);

        if (mysqli_stmt_execute($stmt)) {
            $success = true;
        } else {
            $dbError = "Sorry, your message could not be saved: " . mysqli_error($conn);
        }

        mysqli_stmt_close($stmt);
    }
}

mysqli_close($conn);
?>

<!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        <title>Contact Me</title>
        <link rel="stylesheet" href="stylesheet.css">
    </head>

    <body>
        <div class="container">
            <div class="content">
                <h1>Contact Me</h1>

                <div class="page-block contact-block">
                    <?php if ($success): ?>
                        <h2>Thank you, <?php echo $name; ?>!</h2>
                        <p class="contact-confirm">Your message has been received and saved. I will respond as soon as possible.</p>
                    <?php else: ?>
                        <?php if ($dbError != ""): ?>
                            <p class="error"><?php echo $dbError; ?></p>
                        <?php endif; ?>

                        <form id="contactForm" method="post" action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>" novalidate>
                            <div class="form-group">
                                <label for="name">Name:</label>
                                <input type="text" id="name" name="name" placeholder="John Smith" value="<?php echo $name; ?>">
                                <span class="error" id="nameError"><?php echo $nameErr; ?></span>
                            </div>
                            <div class="form-group">
                                <label for="email">Email:</label>
                                <input type="email" id="email" name="email" placeholder="johnsmith@gmail.com" value="<?php echo $email; ?>">
                                <span class="error" id="emailError"><?php echo $emailErr; ?></span>
                            </div>
                            <div class="form-group">
                                <label for="subject">Subject:</label>
                                <input type="text" id="subject" name="subject" placeholder="What is this about?" value="<?php echo $subject; ?>">
                                <span class="error" id="subjectError"><?php echo $subjectErr; ?></span>
                            </div>
                            <div class="form-group">
                                <label for="message">Message:</label>
                                <textarea id="message" name="message" rows="5" placeholder="Write your message here (at least 20 characters)..."><?php echo $message; ?></textarea>
                                <span class="error" id="messageError"><?php echo $messageErr; ?></span>
                            </div>
                            <div class="form-actions">
                                <button class="submit-button" type="submit">Submit</button>
                            </div>
                        </form>
                    <?php endif; ?>
                </div>
            </div>
            <?php include 'includes/header.php'; ?>
        </div>
        <?php include 'includes/footer.php'; ?>
       
    </body>
</html>