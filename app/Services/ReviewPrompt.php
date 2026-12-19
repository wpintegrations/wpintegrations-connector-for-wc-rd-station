<?php
/**
 * Decides when the plugin's own screen asks for a WordPress.org review.
 *
 * @package WPIntegrations\WcRdStation
 */

namespace WPIntegrations\WcRdStation\Services;

use WPIntegrations\WcRdStation\Models\LogEntry;

defined( 'ABSPATH' ) || exit;

final class ReviewPrompt {

	const OPTION = 'wpi_wcrds_review_dismissed';

	/** Deliveries in a row that must have worked before asking. */
	const DELIVERIES = 5;

	/** @var LogEntry */
	private $logs;

	public function __construct( LogEntry $logs ) {
		$this->logs = $logs;
	}

	/**
	 * True once the latest deliveries all worked, until someone answers.
	 */
	public function is_due(): bool {
		if ( get_option( self::OPTION ) ) {
			return false;
		}

		$latest = $this->logs->where( array(), self::DELIVERIES );
		if ( count( $latest ) < self::DELIVERIES ) {
			return false;
		}

		return array( 'success' ) === array_values( array_unique( wp_list_pluck( $latest, 'level' ) ) );
	}

	/**
	 * Never ask again on this site.
	 */
	public function dismiss(): void {
		update_option( self::OPTION, 1, false );
	}
}
