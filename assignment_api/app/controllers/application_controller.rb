class ApplicationController < ActionController::API
  rescue_from ActiveRecord::RecordNotFound, with: :handle_not_found
  rescue_from ActionController::ParameterMissing, with: :handle_bad_request
  rescue_from ActiveRecord::RecordInvalid, with: :handle_record_invalid
  rescue_from ActiveRecord::ActiveRecordError, with: :handle_record_error

  private

  def render_success(data:, status: :ok, meta: nil)
    payload = { data: data }
    payload[:meta] = meta if meta.present?

    render json: payload, status: status
  end

  def render_error(message:, status:, details: nil)
    payload = { error: { message: message } }
    payload[:error][:details] = details if details.present?

    render json: payload, status: status
  end

  def handle_not_found(exception)
    render_error(message: exception.message, status: :not_found)
  end

  def handle_bad_request(exception)
    render_error(message: exception.message, status: :bad_request)
  end

  def handle_record_invalid(exception)
    render_error(
      message: "Validation failed",
      status: :unprocessable_entity,
      details: exception.record.errors.to_hash
    )
  end

  def handle_record_error(exception)
    render_error(message: exception.message, status: :unprocessable_entity)
  end
end
