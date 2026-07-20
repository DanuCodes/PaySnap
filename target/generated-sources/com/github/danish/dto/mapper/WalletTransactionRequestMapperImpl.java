package com.github.danish.dto.mapper;

import com.github.danish.dto.request.TransactionRequest;
import com.github.danish.dto.request.WalletRequest;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-07-16T15:50:27+0530",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 17.0.19 (Eclipse Adoptium)"
)
@Component
public class WalletTransactionRequestMapperImpl implements WalletTransactionRequestMapper {

    @Override
    public TransactionRequest toTransactionRequest(WalletRequest entity) {
        if ( entity == null ) {
            return null;
        }

        TransactionRequest transactionRequest = new TransactionRequest();

        transactionRequest.setAmount( entity.getBalance() );
        transactionRequest.setFromWalletIban( entity.getIban() );
        transactionRequest.setToWalletIban( entity.getIban() );
        transactionRequest.setId( entity.getId() );

        transactionRequest.setDescription( "Initial balance" );
        transactionRequest.setTypeId( (long) 1L );

        return transactionRequest;
    }

    @Override
    public WalletRequest toWalletRequest(TransactionRequest dto) {
        if ( dto == null ) {
            return null;
        }

        WalletRequest walletRequest = new WalletRequest();

        walletRequest.setId( dto.getId() );

        return walletRequest;
    }
}
