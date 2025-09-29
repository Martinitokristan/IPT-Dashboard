<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome - EduTech</title>
    <link rel="stylesheet" href="{{ mix('css/app.css') }}">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
</head>
<body>
    <div id="app"></div>
    <script src="{{ mix('js/app.js') }}"></script>
   
    
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            console.log('DOM fully loaded and parsed');
            console.log('CSRF Token:', document.querySelector('meta[name="csrf-token"]')?.content);
        });
    </script>

</body>
</html>

