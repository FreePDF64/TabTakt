class Translations {
  // config
  get locale() {
    return chrome.i18n.getMessage("@@ui_locale");
  }

  // Windows
  get window() {
    return chrome.i18n.getMessage("window");
  }
  get currentWindow() {
    return chrome.i18n.getMessage("current_window");
  }
  get addWindow() {
    return chrome.i18n.getMessage("add_window");
  }
  get saveWindow() {
    return chrome.i18n.getMessage("save_window");
  }
  get saveAllWindows() {
    return chrome.i18n.getMessage("save_all_windows");
  }
  get mergeRightWindow() {
    return chrome.i18n.getMessage("merge_right_window");
  }
  get mergeLeftWindow() {
    return chrome.i18n.getMessage("merge_left_window");
  }
  get closeWindow() {
    return chrome.i18n.getMessage("close_window");
  }
  get noStoredWindowHeader() {
    return chrome.i18n.getMessage("no_stored_window_header");
  }
  get noStoredWindowDescription() {
    return chrome.i18n.getMessage("no_stored_window_description");
  }
  get saveCurrentWindow() {
    return chrome.i18n.getMessage("save_current_window");
  }
  get newTabTitleFormPlaceholderToStored() {
    return chrome.i18n.getMessage("new_tab_title_form_placeholder_to_stored");
  }

  // Grouped Tabs
  get pinned() {
    return chrome.i18n.getMessage("pinned");
  }
  get tabGroup() {
    return chrome.i18n.getMessage("tab_group");
  }
  get noStoredTabGroupHeader() {
    return chrome.i18n.getMessage("no_stored_tab_group_header");
  }
  get noStoredTabGroupDescription() {
    return chrome.i18n.getMessage("no_stored_tab_group_description");
  }

  // Tab
  elapsedTime(time: number, unit: string) {
    if (this.locale === "ja") return `${time}${unit}${this.ago}`;
    if (this.locale === "de") return `${this.ago} ${time} ${unit}`;

    return `${time} ${unit} ${this.ago}`;
  }
  get month() {
    return chrome.i18n.getMessage("month");
  }
  get months() {
    return chrome.i18n.getMessage("months");
  }
  get week() {
    return chrome.i18n.getMessage("week");
  }
  get weeks() {
    return chrome.i18n.getMessage("weeks");
  }
  get day() {
    return chrome.i18n.getMessage("day");
  }
  get days() {
    return chrome.i18n.getMessage("days");
  }
  get hour() {
    return chrome.i18n.getMessage("hour");
  }
  get hours() {
    return chrome.i18n.getMessage("hours");
  }
  get min() {
    return chrome.i18n.getMessage("min");
  }
  get mins() {
    return chrome.i18n.getMessage("mins");
  }
  get sec() {
    return chrome.i18n.getMessage("sec");
  }
  get secs() {
    return chrome.i18n.getMessage("secs");
  }
  get ago() {
    return chrome.i18n.getMessage("ago");
  }
  get url() {
    return chrome.i18n.getMessage("url");
  }
  get cancel() {
    return chrome.i18n.getMessage("cancel");
  }
  get add() {
    return chrome.i18n.getMessage("add");
  }
  get searchTabs() {
    return chrome.i18n.getMessage("search_tabs");
  }
  get headerMenu() {
    return chrome.i18n.getMessage("header_menu");
  }
  get headerBack() {
    return chrome.i18n.getMessage("header_back");
  }
  get headerClearSearch() {
    return chrome.i18n.getMessage("header_clear_search");
  }
  get searchTabsAndBookmarks() {
    return chrome.i18n.getMessage("search_tabs_and_bookmarks");
  }
  get searchRecentlyClosed() {
    return chrome.i18n.getMessage("search_recently_closed");
  }
  get searchBookmarks() {
    return chrome.i18n.getMessage("search_bookmarks");
  }
  get historyHeader() {
    return chrome.i18n.getMessage("history_header");
  }
  get historySearch() {
    return chrome.i18n.getMessage("history_search");
  }
  get historyRange() {
    return chrome.i18n.getMessage("history_range");
  }
  get historyAll() {
    return chrome.i18n.getMessage("history_all");
  }
  get historyToday() {
    return chrome.i18n.getMessage("history_today");
  }
  get historyYesterday() {
    return chrome.i18n.getMessage("history_yesterday");
  }
  get historyWeek() {
    return chrome.i18n.getMessage("history_week");
  }
  get historyMonth() {
    return chrome.i18n.getMessage("history_month");
  }
  get historyPermissionExplanation() {
    return chrome.i18n.getMessage("history_permission_explanation");
  }
  get historyAllow() {
    return chrome.i18n.getMessage("history_allow");
  }
  get historyRevoke() {
    return chrome.i18n.getMessage("history_revoke");
  }
  get historyUnavailable() {
    return chrome.i18n.getMessage("history_unavailable");
  }
  get historyLoadError() {
    return chrome.i18n.getMessage("history_load_error");
  }
  get historyOpenError() {
    return chrome.i18n.getMessage("history_open_error");
  }
  get historyCapped() {
    return chrome.i18n.getMessage("history_capped");
  }
  get historyShowMore() {
    return chrome.i18n.getMessage("history_show_more");
  }
  get historyGroupingNote() {
    return chrome.i18n.getMessage("history_grouping_note");
  }
  get bookmarksHeader() {
    return chrome.i18n.getMessage("bookmarks_header");
  }
  get bookmarksLoadError() {
    return chrome.i18n.getMessage("bookmarks_load_error");
  }
  get bookmarksOpenError() {
    return chrome.i18n.getMessage("bookmarks_open_error");
  }
  get bookmarksShowMore() {
    return chrome.i18n.getMessage("bookmarks_show_more");
  }
  get noResultsFound() {
    return chrome.i18n.getMessage("no_results_found");
  }
  get groupTabsSearchResultTabs() {
    return chrome.i18n.getMessage("group_tabs_search_result_tabs");
  }
  get groupTabsSearchResultTabsDescription() {
    return chrome.i18n.getMessage("group_tabs_search_result_tabs_description");
  }
  get groupSearchError() {
    return chrome.i18n.getMessage("group_search_error");
  }
  groupSearchConfirm(count: number) {
    return chrome.i18n.getMessage("group_search_confirm", String(count));
  }
  get recentlyClosedHeader() {
    return chrome.i18n.getMessage("recently_closed_header");
  }
  get recentlyClosedEmpty() {
    return chrome.i18n.getMessage("recently_closed_empty");
  }
  get recentlyClosedLoadError() {
    return chrome.i18n.getMessage("recently_closed_load_error");
  }
  get recentlyClosedRestoreError() {
    return chrome.i18n.getMessage("recently_closed_restore_error");
  }
  get recentlyClosedRestore() {
    return chrome.i18n.getMessage("recently_closed_restore");
  }
  get recentlyClosedUntitled() {
    return chrome.i18n.getMessage("recently_closed_untitled");
  }
  recentlyClosedWindow(count: number) {
    return chrome.i18n.getMessage("recently_closed_window", String(count));
  }
  get openSidePanel() {
    return chrome.i18n.getMessage("open_side_panel");
  }
  get closeSidePanel() {
    return chrome.i18n.getMessage("close_side_panel");
  }
  get openDashboard() {
    return chrome.i18n.getMessage("open_dashboard");
  }
  get rateTabTakt() {
    return chrome.i18n.getMessage("rate_tabtakt");
  }
  get projectPage() {
    return chrome.i18n.getMessage("project_page");
  }
  get copyUrl() {
    return chrome.i18n.getMessage("copy_url");
  }
  get duplicateTab() {
    return chrome.i18n.getMessage("duplicate_tab");
  }
  get addNewTabNext() {
    return chrome.i18n.getMessage("add_new_tab_next");
  }
  get addNewTabInGroup() {
    return chrome.i18n.getMessage("add_new_tab_in_group");
  }
  get addNewTabInWindow() {
    return chrome.i18n.getMessage("add_new_tab_in_window");
  }
  get pin() {
    return chrome.i18n.getMessage("pin");
  }
  get unpin() {
    return chrome.i18n.getMessage("unpin");
  }
  get addToNewGroup() {
    return chrome.i18n.getMessage("add_to_new_group");
  }
  get removeFromGroup() {
    return chrome.i18n.getMessage("remove_from_group");
  }
  get screenshotVisibleArea() {
    return chrome.i18n.getMessage("screenshot_visible_area");
  }
  get saveTabGroup() {
    return chrome.i18n.getMessage("save_tab_group");
  }
  get ungroup() {
    return chrome.i18n.getMessage("ungroup");
  }
  get closeGroup() {
    return chrome.i18n.getMessage("close_group");
  }
  get unpinAll() {
    return chrome.i18n.getMessage("unpin_all");
  }
  get closeAll() {
    return chrome.i18n.getMessage("close_all");
  }
  get duplicated() {
    return chrome.i18n.getMessage("duplicated");
  }
  get resolveDuplicates() {
    return chrome.i18n.getMessage("resolve_duplicates");
  }
  get resolveAllDuplicates() {
    return chrome.i18n.getMessage("resolve_all_duplicates");
  }
  resolveAllDuplicatesResult(count: number) {
    return chrome.i18n.getMessage(
      "resolve_all_duplicates_result",
      String(count),
    );
  }
  resolveAllDuplicatesPartial(count: number) {
    return chrome.i18n.getMessage(
      "resolve_all_duplicates_partial",
      String(count),
    );
  }
  get resolveAllDuplicatesEmpty() {
    return chrome.i18n.getMessage("resolve_all_duplicates_empty");
  }
  get resolveAllDuplicatesError() {
    return chrome.i18n.getMessage("resolve_all_duplicates_error");
  }
  get themeColorSettingHeader() {
    return chrome.i18n.getMessage("theme_color_setting_header");
  }
  get themeColorAccent() {
    return chrome.i18n.getMessage("theme_color_accent");
  }
  get themeColorToolbar() {
    return chrome.i18n.getMessage("theme_color_toolbar");
  }
  get themeColorToolbarInherited() {
    return chrome.i18n.getMessage("theme_color_toolbar_inherited");
  }
  get themeColorCustom() {
    return chrome.i18n.getMessage("theme_color_custom");
  }
  get themeColorApply() {
    return chrome.i18n.getMessage("theme_color_apply");
  }
  get themeColorReset() {
    return chrome.i18n.getMessage("theme_color_reset");
  }
  get themeColorInvalidHex() {
    return chrome.i18n.getMessage("theme_color_invalid_hex");
  }
  themeColorName(preset: string) {
    return (
      chrome.i18n.getMessage(`theme_color_name_${preset.toLowerCase()}`) ||
      preset
    );
  }
  get mode() {
    return chrome.i18n.getMessage("mode");
  }
  get light() {
    return chrome.i18n.getMessage("light");
  }
  get dark() {
    return chrome.i18n.getMessage("dark");
  }
  get system() {
    return chrome.i18n.getMessage("system");
  }
  get popupSettingHeader() {
    return chrome.i18n.getMessage("popup_setting_header");
  }
  get popupSizeHeader() {
    return chrome.i18n.getMessage("popup_size_header");
  }
  get popupSizeDescription() {
    return chrome.i18n.getMessage("popup_size_description");
  }
  get toolbarSettingHeader() {
    return chrome.i18n.getMessage("toolbar_setting_header");
  }
  get toolbarIconClickBehaviorSettingHeader() {
    return chrome.i18n.getMessage("toolbar_icon_click_behavior_setting_header");
  }
  get toolbarIconClickBehaviorSelectPopup() {
    return chrome.i18n.getMessage("toolbar_icon_click_behavior_select_popup");
  }
  get toolbarIconClickBehaviorSelectSidePanel() {
    return chrome.i18n.getMessage(
      "toolbar_icon_click_behavior_select_side_panel",
    );
  }
  get height() {
    return chrome.i18n.getMessage("height");
  }
  get width() {
    return chrome.i18n.getMessage("width");
  }
  get scale() {
    return chrome.i18n.getMessage("scale");
  }
  get save() {
    return chrome.i18n.getMessage("save");
  }
  get saving() {
    return chrome.i18n.getMessage("saving");
  }
  get savedSuccessfully() {
    return chrome.i18n.getMessage("saved_successfully");
  }
  get savedError() {
    return chrome.i18n.getMessage("saved_error");
  }
  get popupSizeValidationErrorValueFormat() {
    return chrome.i18n.getMessage("popup_size_validation_error_value_format");
  }
  get popupSizeValidationErrorValueRange() {
    return chrome.i18n.getMessage("popup_size_validation_error_value_range");
  }
  get fontSize() {
    return chrome.i18n.getMessage("font_size");
  }
  get fontSizeDefault() {
    return chrome.i18n.getMessage("font_size_default");
  }
  get fontSizeShortcuts() {
    return chrome.i18n.getMessage("font_size_shortcuts");
  }
  get settings() {
    return chrome.i18n.getMessage("settings");
  }
  get feedback() {
    return chrome.i18n.getMessage("feedback");
  }

  // OptionsHeader
  get optionsNavigationSaveAndRestore() {
    return chrome.i18n.getMessage("options_navigation_save_and_restore");
  }
  get optionsNavigationTidyTabs() {
    return chrome.i18n.getMessage("options_navigation_tidy_tabs");
  }
  get optionsNavigationSettings() {
    return chrome.i18n.getMessage("options_navigation_settings");
  }

  // TidyTabPage
  get cleanupTabsHeader() {
    return chrome.i18n.getMessage("cleanup_tabs_header");
  }
  get tabCleanerHeader() {
    return chrome.i18n.getMessage("tab_cleaner_header");
  }
  get tabCleanerDescription() {
    return chrome.i18n.getMessage("tab_cleaner_description");
  }
  get tabCleanerValidationErrorValueFormat() {
    return chrome.i18n.getMessage("tab_cleaner_validation_error_value_format");
  }
  get duration() {
    return chrome.i18n.getMessage("duration");
  }
  get unit() {
    return chrome.i18n.getMessage("unit");
  }
  get durationUnitDay() {
    return chrome.i18n.getMessage("duration_unit_day");
  }
  get durationUnitHour() {
    return chrome.i18n.getMessage("duration_unit_hour");
  }
  get tabGroupingHeader() {
    return chrome.i18n.getMessage("tab_grouping_header");
  }
  get tabGroupingGroupTabsNow() {
    return chrome.i18n.getMessage("tab_grouping_group_tabs_now");
  }
  get tabGroupingGroupTabsAutomatically() {
    return chrome.i18n.getMessage("tab_grouping_group_tabs_automatically");
  }
  get tabGroupingDetailSettingsSubheader() {
    return chrome.i18n.getMessage("tab_grouping_detail_settings_subheader");
  }
  get tabGroupingAutoCollapseUnusedTabGroups() {
    return chrome.i18n.getMessage(
      "tab_grouping_auto_collapse_unused_tab_groups",
    );
  }
  get tabGroupingAutoUngroupSingleTabGroups() {
    return chrome.i18n.getMessage(
      "tab_grouping_auto_ungroup_single_tab_groups",
    );
  }
  get tabGroupingApplyAutoGroupingToCurrentTabOnly() {
    return chrome.i18n.getMessage(
      "tab_grouping_apply_auto_grouping_to_current_tab_only",
    );
  }
  get tabGroupingApplyAutoGroupingToCurrentTabOnlyDescription() {
    return chrome.i18n.getMessage(
      "tab_grouping_apply_auto_grouping_to_current_tab_only_description",
    );
  }
  get tabGroupingSortGroupsAlphabetically() {
    return chrome.i18n.getMessage("tab_grouping_sort_groups_alphabetically");
  }
  get tabGroupingGroupTabsBy() {
    return chrome.i18n.getMessage("tab_grouping_group_tabs_by");
  }
  get tabGroupingGroupTabsByMenuItemDomain() {
    return chrome.i18n.getMessage(
      "tab_grouping_group_tabs_by_menu_item_domain",
    );
  }
  get tabGroupingGroupTabsByMenuItemSubdomain() {
    return chrome.i18n.getMessage(
      "tab_grouping_group_tabs_by_menu_item_subdomain",
    );
  }
  // Tab count badge
  get badgeHeader() {
    return chrome.i18n.getMessage("badge_header");
  }
  get badgeBackgroundColor() {
    return chrome.i18n.getMessage("badge_background_color");
  }
  get badgeTextColor() {
    return chrome.i18n.getMessage("badge_text_color");
  }
  get badgePreview() {
    return chrome.i18n.getMessage("badge_preview");
  }
  get badgeApply() {
    return chrome.i18n.getMessage("badge_apply");
  }
  get badgeResetColors() {
    return chrome.i18n.getMessage("badge_reset_colors");
  }
  get badgeSaved() {
    return chrome.i18n.getMessage("badge_saved");
  }
  get badgeError() {
    return chrome.i18n.getMessage("badge_error");
  }
  badgeTotalTabs(count: number) {
    return chrome.i18n.getMessage(
      count === 1 ? "badge_total_tab" : "badge_total_tabs",
      [String(count)],
    );
  }
  badgeWindowTabs(window: number, count: number) {
    return chrome.i18n.getMessage(
      count === 1 ? "badge_window_tab" : "badge_window_tabs",
      [String(window), String(count)],
    );
  }

  // JSON backup
  get backupTitle() {
    return chrome.i18n.getMessage("backup_title");
  }
  get backupExport() {
    return chrome.i18n.getMessage("backup_export");
  }
  get backupImport() {
    return chrome.i18n.getMessage("backup_import");
  }
  get backupDescription() {
    return chrome.i18n.getMessage("backup_description");
  }
  get backupChoose() {
    return chrome.i18n.getMessage("backup_choose");
  }
  get backupMerge() {
    return chrome.i18n.getMessage("backup_merge");
  }
  get backupReplace() {
    return chrome.i18n.getMessage("backup_replace");
  }
  get backupReplaceWarning() {
    return chrome.i18n.getMessage("backup_replace_warning");
  }
  get backupConfirm() {
    return chrome.i18n.getMessage("backup_confirm");
  }
  get backupApply() {
    return chrome.i18n.getMessage("backup_apply");
  }
  get backupInvalid() {
    return chrome.i18n.getMessage("backup_invalid");
  }
  get backupTooLarge() {
    return chrome.i18n.getMessage("backup_too_large");
  }
  get backupExportError() {
    return chrome.i18n.getMessage("backup_export_error");
  }
  get backupImportError() {
    return chrome.i18n.getMessage("backup_import_error");
  }
  get backupAdded() {
    return chrome.i18n.getMessage("backup_added");
  }
  get backupImported() {
    return chrome.i18n.getMessage("backup_imported");
  }
  backupCounts(windows: number, groups: number) {
    return chrome.i18n.getMessage("backup_counts", [
      String(windows),
      String(groups),
    ]);
  }

  // Common
  get addTab() {
    return chrome.i18n.getMessage("add_tab");
  }
  get editTitle() {
    return chrome.i18n.getMessage("edit_title");
  }
  get open() {
    return chrome.i18n.getMessage("open");
  }
  get remove() {
    return chrome.i18n.getMessage("remove");
  }
  get toSelect() {
    return chrome.i18n.getMessage("to_select");
  }
  get toNavigate() {
    return chrome.i18n.getMessage("to_navigate");
  }
  get toClose() {
    return chrome.i18n.getMessage("to_close");
  }
}

const t = new Translations();

export default t;
