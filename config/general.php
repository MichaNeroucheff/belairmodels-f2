<?php
/**
 * General Configuration
 *
 * All of your system's general configuration settings go in here. You can see a
 * list of the available settings in vendor/craftcms/cms/src/config/GeneralConfig.php.
 *
 * @see \craft\config\GeneralConfig
 * @link https://craftcms.com/docs/5.x/reference/config/general.html
 */

use craft\config\GeneralConfig;
use craft\helpers\App;

$isRestrictedEnvironment = App::env('CRAFT_ENVIRONMENT') !== 'dev';

return GeneralConfig::create()
    // Set the default week start day for date pickers (0 = Sunday, 1 = Monday, etc.)
    ->defaultWeekStartDay(1)
    // Prevent generated URLs from including "index.php"
    ->omitScriptNameInUrls()
    // Preload Single entries as Twig variables
    ->preloadSingles()
    // Prevent user enumeration attacks
    // Gestion des slugs
    ->slugWordSeparator('-')
    ->limitAutoSlugsToAscii(true)
    ->preventUserEnumeration()
    // Set the @webroot alias so the clear-caches command knows where to find CP resources
    ->aliases([
        '@web' => App::env('PRIMARY_SITE_URL'),
        '@webroot' => dirname(__DIR__) . '/web',
        '@assetsUrl' => App::env('ASSETS_BASE_URL'),
        '@assetsPath' => App::env('ASSETS_BASE_PATH'),
    ])
    // Admin panel settings
    ->cpTrigger('admin-panel-Fvx17G6mJ9q') // ton chemin d'accès admin personnalisé
    // global settings
    ->allowAdminChanges(App::env('CRAFT_ALLOW_ADMIN_CHANGES') ?? false)
    ->devMode(App::env('CRAFT_ENVIRONMENT') === 'dev')
    // Production security restrictions
    ->enableGql(!$isRestrictedEnvironment)
    ->disabledUtilities($isRestrictedEnvironment ? [
        'system-report',
        'php-info',
        'system-messages',
        'asset-indexes',
        'queue-manager',
        'clear-caches',
        'deprecation-errors',
        'db-backup',
        'find-replace',
        'migrations',
        'project-config',
    ] : [])
;
