# frozen_string_literal: true

# Plain path helpers for feature specs. Hanami has no Rails-style
# `*_path`/`*_url` route helpers generated from config/routes.rb — these
# are just the literal paths that file defines, named to match what the
# ported Rails feature specs already call.
module RouteHelpers
  def root_path = "/"

  def archives_path = "/archives"
  def archive_path(archive) = "/archives/#{archive.id}"
  def new_archive_path = "/archives/new"
  def edit_archive_path(archive) = "/archives/#{archive.id}/edit"

  def papers_path = "/papers"
  def paper_path(paper) = "/papers/#{paper.id}"
  def new_paper_path = "/papers/new"
  def edit_paper_path(paper) = "/papers/#{paper.id}/edit"

  def series_index_path = "/series"
  def series_path(series) = "/series/#{series.id}"
  def new_series_path = "/series/new"
  def edit_series_path(series) = "/series/#{series.id}/edit"
end

RSpec.configure do |config|
  config.include RouteHelpers, type: :feature
end
