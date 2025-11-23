package in.sp.main.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;

import in.sp.main.entity.TwilioConfig;

@Service
public class SmsService {
	@Autowired
	private TwilioConfig twilioConfig;

	public void sendMessage(String toPhoneNumber, String body) {
	    Message message = Message.creator(
	            new PhoneNumber(toPhoneNumber),
	            new PhoneNumber(twilioConfig.getPhoneNumber()),
	            body
	    ).create();

	    System.out.println("SMS sent to " + toPhoneNumber + " | SID: " + message.getSid());
	}
}
