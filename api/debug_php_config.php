<?php
header('Content-Type: application/json');

$config = [
    'max_file_uploads' => ini_get('max_file_uploads'),
    'upload_max_filesize' => ini_get('upload_max_filesize'),
    'post_max_size' => ini_get('post_max_size'),
    'max_input_vars' => ini_get('max_input_vars'),
    'max_execution_time' => ini_get('max_execution_time'),
    'memory_limit' => ini_get('memory_limit'),
    'max_input_time' => ini_get('max_input_time'),
    'file_uploads' => ini_get('file_uploads') ? 'Habilitado' : 'Deshabilitado',
    'upload_tmp_dir' => ini_get('upload_tmp_dir') ?: 'Por defecto',
];

echo json_encode($config, JSON_PRETTY_PRINT);
?>

