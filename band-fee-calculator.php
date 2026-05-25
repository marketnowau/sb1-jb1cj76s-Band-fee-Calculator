<?php
/*
Plugin Name: Band Fee Calculator
Description: A calculator for band leaders to calculate fees and profits
Version: 1.0
Author: Entertainment Now Pty Ltd
*/

// Prevent direct access to this file
if (!defined('ABSPATH')) {
    exit;
}

// Add scripts and styles
function bfc_enqueue_assets() {
    wp_enqueue_style('bfc-styles', plugin_dir_url(__FILE__) . 'dist/assets/index-BEDYtmX9.css');
    wp_enqueue_script('bfc-script', plugin_dir_url(__FILE__) . 'dist/assets/index-B8_kNwyO.js', array(), '1.0', true);
}
add_action('wp_enqueue_scripts', 'bfc_enqueue_assets');

// Register shortcode
function bfc_calculator_shortcode() {
    return '<div id="band-fee-calculator-root"></div>';
}
add_shortcode('band_fee_calculator', 'bfc_calculator_shortcode');