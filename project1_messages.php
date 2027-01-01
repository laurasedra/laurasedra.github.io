<?php
// Connect to MySQL and fetch all saved contact messages, newest first
include 'includes/db.php';

$sql = "SELECT id, name, email, subject, message, submitted_at FROM contact_messages ORDER BY submitted_at DESC";
$result = mysqli_query($conn, $sql);
?>

<!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        <title>Messages</title>
        <link rel="stylesheet" href="stylesheet.css?v=<?php echo filemtime('stylesheet.css'); ?>">
    </head>
    <body>
        <div class="container">
            <div class="content">
                <h1>Messages</h1>

                <?php if (mysqli_num_rows($result) > 0): ?>
                    <!-- Responsive wrapper keeps the table aligned with the header and footer -->
                    <div class="table-wrapper">
                        <table class="messages-table">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Subject</th>
                                <th>Message</th>
                                <th>Submitted</th>
                            </tr>
                            <?php while ($row = mysqli_fetch_assoc($result)): ?>
                                <tr>
                                    <td><?php echo $row["id"]; ?></td>
                                    <td><?php echo $row["name"]; ?></td>
                                    <td><?php echo $row["email"]; ?></td>
                                    <td><?php echo $row["subject"]; ?></td>
                                    <td><?php echo $row["message"]; ?></td>
                                    <td><?php echo $row["submitted_at"]; ?></td>
                                </tr>
                            <?php endwhile; ?>
                        </table>
                    </div>
                <?php else: ?>
                    <p>No messages yet.</p>
                <?php endif; ?>

                <?php mysqli_close($conn); ?>
            </div>
            <?php include 'includes/header.php'; ?>
        </div>
        <?php include 'includes/footer.php'; ?>
    </body>
</html>