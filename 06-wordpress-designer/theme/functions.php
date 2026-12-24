<?php
/**
 * Puddle and Paw: loads the font and stylesheet, and groups the clinic patterns.
 */

add_action( 'wp_enqueue_scripts', 'puddle_and_paw_styles' );
function puddle_and_paw_styles() {
	wp_enqueue_style( 'puddle-and-paw-font', 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap', array(), null );
	wp_enqueue_style( 'puddle-and-paw', get_stylesheet_uri(), array(), wp_get_theme()->get( 'Version' ) );
}

add_action( 'after_setup_theme', 'puddle_and_paw_setup' );
function puddle_and_paw_setup() {
	add_editor_style( array( 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap', 'style.css' ) );
}

add_action( 'init', 'puddle_and_paw_patterns' );
function puddle_and_paw_patterns() {
	register_block_pattern_category( 'puddle-and-paw', array( 'label' => __( 'Clinic sections', 'puddle-and-paw' ) ) );
}
