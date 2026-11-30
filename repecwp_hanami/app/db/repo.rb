# frozen_string_literal: true

require "hanami/db/repo"

module RepecwpHanami
  module DB
    # App-wide base class for ROM repos (e.g. {RepecwpHanami::Repos::PaperRepo}).
    class Repo < Hanami::DB::Repo
    end
  end
end
